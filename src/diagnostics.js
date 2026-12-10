// Keep structural diagnostics only: never copy request/response bodies or field values.
export function apiDiagnostic(stage, request, response, json) {
  const logId = Object.entries(response.headers ?? {}).find(([name]) => name.toLowerCase() === 'x-tt-logid')?.[1];
  const fields = (Array.isArray(json?.error?.field_violations) ? json.error.field_violations : [])
    .map((item) => item?.field).filter((field) => typeof field === 'string' && /^[a-zA-Z_][\w.[\]-]{0,199}$/.test(field)).slice(0, 20);
  const result = { time: new Date().toISOString(), stage, httpStatus: response.status,
    code: Number.isInteger(json?.code) ? json.code : null,
    requestId: typeof logId === 'string' && /^[\w-]{1,128}$/.test(logId) ? logId : undefined, fields };
  if (new URL(request.url).pathname.endsWith('/descendant')) {
    try {
      const body = JSON.parse(request.body);
      if (Array.isArray(body.descendants)) {
        const types = {};
        let maxTextRunLength = 0;
        const readOnly = new Set();
        for (const block of body.descendants) {
          if (Number.isSafeInteger(block.block_type)) types[block.block_type] = (types[block.block_type] ?? 0) + 1;
          for (const key of ['parent_id', 'revision_id', 'comment_ids']) if (Object.hasOwn(block, key)) readOnly.add(key);
          if (block.table?.cells) readOnly.add('table.cells');
          if (block.table?.property?.merge_info) readOnly.add('table.property.merge_info');
          for (const field of Object.values(block)) {
            for (const element of field?.elements ?? []) {
              if (typeof element.text_run?.content === 'string') maxTextRunLength = Math.max(maxTextRunLength, element.text_run.content.length);
            }
          }
        }
        result.blocks = { roots: Array.isArray(body.children_id) ? body.children_id.length : null,
          total: body.descendants.length, types, maxTextRunLength, readOnlyFields: [...readOnly],
          imageTokens: {
            present: body.descendants.filter((b) => b.block_type === 27 && Object.hasOwn(b.image ?? {}, 'token')).length,
            empty: body.descendants.filter((b) => b.block_type === 27 && b.image?.token === '').length,
          },
          tables: body.descendants.flatMap((b, index) => b.block_type === 31 ? [{
            index, rows: Number.isSafeInteger(b.table?.property?.row_size) ? b.table.property.row_size : null,
            columns: Number.isSafeInteger(b.table?.property?.column_size) ? b.table.property.column_size : null,
            children: Array.isArray(b.children) ? b.children.length : null,
            widths: Array.isArray(b.table?.property?.column_width)
              ? b.table.property.column_width.slice(0, 100).map((n) => Number.isSafeInteger(n) ? n : null) : null,
          }] : []).slice(0, 100) };
      }
    } catch { /* Do not fall back to logging the raw request. */ }
  }
  return result;
}
