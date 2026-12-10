import assert from 'node:assert/strict';
import test from 'node:test';
import { apiDiagnostic } from '../src/diagnostics.js';
import { FeishuClient } from '../src/feishu.js';

test('records structural error information without note text, URLs, tokens or rejected values', () => {
  const secret = 'credential-sensitive-value';
  const content = 'private-note-content';
  const report = apiDiagnostic('写入文档块', {
    url: 'https://open.feishu.cn/open-apis/docx/v1/documents/private-id/blocks/private-id/descendant',
    body: JSON.stringify({ children_id: ['private-block'], descendants: [{ block_type: 2, block_id: 'private-block',
      text: { elements: [{ text_run: { content, text_element_style: { link: { url: 'https://private.example/image?token=' + secret } } } }] } }] }),
  }, { status: 400, headers: { 'X-Tt-Logid': 'TRACE123' } }, {
    code: 1770001, msg: secret,
    error: { field_violations: [{ field: 'descendants[0].text.elements', description: content, value: secret }, { field: 'https://private.example/token=' + secret }] },
  });
  assert.deepEqual(report.fields, ['descendants[0].text.elements']);
  assert.equal(report.requestId, 'TRACE123');
  assert.equal(report.blocks.total, 1);
  assert.equal(report.blocks.maxTextRunLength, content.length);
  const saved = JSON.stringify(report);
  for (const forbidden of [secret, content, 'private-id', 'private-block', 'https://private.example']) assert.ok(!saved.includes(forbidden));
});

test('1770001 is reported as invalid parameters with field paths and sent to diagnostic callback', async () => {
  const events = [];
  const client = new FeishuClient(async () => ({ status: 400, headers: { 'x-tt-logid': 'TRACE456' }, json: {
    code: 1770001, msg: 'invalid param', error: { field_violations: [{ field: 'descendants[1].table.cells' }] },
  } }), { appId: 'cli_test', appSecret: 'secret', diagnostic: (event) => events.push(event) });
  await assert.rejects(() => client.json('写入文档块', '/docx/v1/documents/d/blocks/d/descendant', 'POST', { children_id: [], descendants: [] }),
    (error) => /请求参数无效/.test(error.message) && /descendants\[1\].table.cells/.test(error.message) && !/请核对对应的飞书应用权限/.test(error.message));
  assert.equal(events.length, 1);
  assert.equal(events[0].code, 1770001);
});

test('a diagnostic storage failure never masks the actual API error', async () => {
  const client = new FeishuClient(async () => ({ status: 400, json: { code: 1770001 } }),
    { appId: 'cli_test', appSecret: 'secret', diagnostic: () => { throw new Error('storage error'); } });
  await assert.rejects(() => client.json('写入文档块', '/docx/v1/documents/d/blocks/d/descendant', 'POST', {}), /1770001/);
});

test('plugin persists only the last 30 events and exposes a copyable diagnostic report', async () => {
  const { readFileSync } = await import('node:fs');
  const { runInNewContext } = await import('node:vm');
  const { createRequire } = await import('node:module');
  const nodeRequire = createRequire(import.meta.url);
  class Base {}
  const context = { module: { exports: {} }, require: (id) => id === 'obsidian'
    ? { Plugin: Base, PluginSettingTab: Base, Modal: Base } : nodeRequire(id),
    document: { createElement: () => ({}) }, URL, URLSearchParams, TextEncoder, TextDecoder,
    structuredClone, crypto, Buffer, Blob, FormData, Response, setTimeout, clearTimeout };
  runInNewContext(readFileSync(new URL('../main.js', import.meta.url), 'utf8'), context);
  const plugin = new context.module.exports.default();
  plugin.manifest = { version: "0.1.22" };
  const saved = [];
  plugin.saveData = async (data) => saved.push(data);
  for (let index = 0; index < 35; index++) await plugin.recordDiagnostic({ code: 1770001, index });
  assert.equal(saved.at(-1).diagnostics.length, 30);
  const report = JSON.parse(plugin.diagnosticReport());
  assert.equal(report.version, '0.1.22');
  assert.equal(report.events[0].index, 5);
  assert.equal(report.events.at(-1).index, 34);
});


test('reports numeric table dimensions and token presence without image secrets', () => {
  const diagnostic = apiDiagnostic('write', { url: 'https://open.feishu.cn/open-apis/docx/v1/documents/d/blocks/d/descendant',
    body: JSON.stringify({ children_id: ['t'], descendants: [
      { block_type: 31, children: ['c'], table: { property: { row_size: 1, column_size: 1, column_width: [100] } } },
      { block_type: 27, image: { token: '' } }, { block_type: 27, image: { token: 'secret-token' } },
      { block_type: 27, image: {} },
    ] }) }, { status: 400 }, { code: 1770001 });
  assert.deepEqual(diagnostic.blocks.imageTokens, { present: 2, empty: 1 });
  assert.deepEqual(diagnostic.blocks.tables, [{ index: 0, rows: 1, columns: 1, children: 1, widths: [100] }]);
  assert.doesNotMatch(JSON.stringify(diagnostic), /secret-token/);
});
