// Use source positions to recognize delimiters before Markdown consumes escapes.
export function markHighlights(source, parse) {
  const highlights = [];
  if (!source.includes("==")) return { source, highlights };
  const tree = parse(source);
  const replacements = [];
  function scanContainer(node) {
    const candidates = [];
    function collect(child) {
      if (child.type === "text" && child.position) {
        const start = child.position.start.offset;
        const raw = source.slice(start, child.position.end.offset);
        for (const match of raw.matchAll(/(?<!=)==(?!=)/g)) {
          const offset = start + match.index;
          let escape = offset;
          while (escape > 0 && source[escape - 1] === "\\") escape--;
          if ((offset - escape) % 2) continue;
          candidates.push({ offset, open: /\S/.test(source[offset + 2] ?? "") && source[offset + 2] !== "=",
            close: /\S/.test(source[offset - 1] ?? "") && source[offset - 1] !== "=" });
        }
      } else if (child.type === "link" && child.position &&
          !source.slice(child.position.start.offset, child.position.end.offset).startsWith("[")) {
        // Autolinks display their destination itself: never modify that URL as source syntax.
      } else if (["image", "imageReference", "html"].includes(child.type)) {
        candidates.push({ barrier: true });
      } else if (child.children) child.children.forEach(collect);
      // Code contents, link destinations and image captions are never scanned.
    }
    node.children.forEach(collect);
    let opening;
    for (const candidate of candidates) {
      if (candidate.barrier) { opening = undefined; continue; }
      if (opening && candidate.close) {
        const id = crypto.randomUUID();
        const highlight = { start: `⟦fh-${id}-start⟧`, end: `⟦fh-${id}-end⟧` };
        highlights.push(highlight);
        replacements.push({ offset: opening.offset, token: highlight.start }, { offset: candidate.offset, token: highlight.end });
        opening = undefined;
      } else if (!opening && candidate.open) opening = candidate;
    }
  }
  function visit(node) {
    if (["paragraph", "heading", "tableCell"].includes(node.type)) scanContainer(node);
    else node.children?.forEach(visit);
  }
  visit(tree);
  for (const { offset, token } of replacements.sort((a, b) => b.offset - a.offset)) {
    source = source.slice(0, offset) + token + source.slice(offset + 2);
  }
  return { source, highlights };
}

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Apply native text background after Feishu has resolved Markdown styles and links.
export function applyHighlights(converted, highlights = []) {
  if (!highlights.length) return converted;
  const result = structuredClone(converted);
  const tokens = new Map(highlights.flatMap((pair, id) => [
    [pair.start, { id, kind: "start" }], [pair.end, { id, kind: "end" }],
  ]));
  const pattern = new RegExp([...tokens.keys()].map(escapeRegex).join("|"), "gu");
  const found = new Set();
  for (const block of result.blocks) {
    for (const field of Object.values(block)) {
      if (!Array.isArray(field?.elements)) continue;
      let offset = 0;
      const runs = field.elements.map((element) => {
        const content = element.text_run?.content ?? "\uFFFC";
        const run = { element, content, start: offset, end: offset + content.length };
        offset = run.end;
        return run;
      });
      const content = runs.map((run) => run.content).join("");
      const spans = [];
      let active, cursor = 0;
      for (const match of content.matchAll(pattern)) {
        if (found.has(match[0])) throw new Error("飞书高亮标记重复，已停止发布。");
        found.add(match[0]);
        spans.push({ start: cursor, end: match.index, highlighted: active !== undefined });
        const token = tokens.get(match[0]);
        if (token.kind === "start") {
          if (active !== undefined) throw new Error("飞书高亮边界异常，已停止发布。");
          active = token.id;
        } else {
          if (active !== token.id) throw new Error("飞书高亮边界无法匹配，已停止发布。");
          active = undefined;
        }
        cursor = match.index + match[0].length;
      }
      if (active !== undefined) throw new Error("飞书转换后高亮跨越了不支持的块边界，已停止发布。");
      spans.push({ start: cursor, end: content.length, highlighted: false });
      field.elements = runs.flatMap((run) => {
        if (!run.element.text_run) return [run.element];
        return spans.flatMap((span) => {
          const start = Math.max(run.start, span.start);
          const end = Math.min(run.end, span.end);
          if (start >= end) return [];
          const text = { ...run.element.text_run, content: run.content.slice(start - run.start, end - run.start) };
          if (span.highlighted) text.text_element_style = { ...text.text_element_style, background_color: 3 };
          return [{ ...run.element, text_run: text }];
        });
      });
    }
  }
  if (found.size !== tokens.size) throw new Error("飞书转换后未保留全部高亮标记，已停止发布；原正文尚未替换。");
  return result;
}
