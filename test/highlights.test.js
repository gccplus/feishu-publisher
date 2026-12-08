import assert from 'node:assert/strict';
import test from 'node:test';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { prepareMarkdown } from '../src/markdown.js';
import { applyHighlights } from '../src/highlights.js';
import { FeishuClient } from '../src/feishu.js';

const run = (content, style = {}) => ({ text_run: { content, text_element_style: style } });
const block = (id, elements, type = 'text') => ({ block_id: id, block_type: type === 'heading1' ? 3 : 2, [type]: { elements } });
const converted = (blocks) => ({ first_level_block_ids: blocks.map((b) => b.block_id), blocks });
const text = (elements) => elements.map((e) => e.text_run.content).join('');

test('marks text highlights across bold, emphasis, links, lists, callouts and table cells', () => {
  const note = prepareMarkdown('==普通== ==**粗体**== ==_斜体_== ==[链接](https://example.com/a==b)==\n\n- ==列表==\n\n> [!NOTE] ==标题==\n> ==正文==\n\n| 字段 | 值 |\n|---|---|\n| A | ==表格== |', 'Test');
  assert.equal(note.highlights.length, 8);
  for (const pair of note.highlights) {
    assert.ok(note.markdown.includes(pair.start));
    assert.ok(note.markdown.includes(pair.end));
  }
  assert.match(note.markdown, /https:\/\/example.com\/a==b/);
  const parsed = fromMarkdown(note.markdown);
  const types = [];
  const visit = (node) => { types.push(node.type); node.children?.forEach(visit); };
  visit(parsed);
  assert.ok(types.includes('strong'));
  assert.ok(types.includes('emphasis'));
  assert.ok(types.includes('link'));
});

test('preserves escaped equals, code, literal entities, image paths and unmatched syntax', () => {
  const source = '\\==转义==\n\n`==行内代码==`\n\n```js\nx == y; // ==代码==\n```\n\n![==图片==](folder/a==b.png)\n\n&#61;&#61;实体&#61;&#61;\n\n==未闭合\n\n==另一个段落\n\n====\n\n比较 a == b';
  const note = prepareMarkdown(source, 'Test');
  assert.equal(note.highlights.length, 0);
  assert.match(note.markdown, /==行内代码==/);
  assert.match(note.markdown, /==代码==/);
  assert.equal(note.assets[0].path, 'folder/a==b.png');
});

test('applies native background to exact ranges across fragmented runs, preserving other styles', () => {
  const { highlights: [pair] } = prepareMarkdown('==高亮==', 'Test');
  const original = converted([block('p', [run('前' + pair.start.slice(0, 9)), run(pair.start.slice(9) + '高', { bold: true }),
    run('亮' + pair.end.slice(0, 7), { italic: true, link: { url: 'https://example.com' } }), run(pair.end.slice(7) + '后')])]);
  const applied = applyHighlights(original, [pair]);
  const elements = applied.blocks[0].text.elements;
  assert.equal(text(elements), '前高亮后');
  assert.deepEqual(elements.map((e) => e.text_run.text_element_style.background_color), [undefined, 3, 3, undefined]);
  assert.equal(elements[1].text_run.text_element_style.bold, true);
  assert.deepEqual(elements[2].text_run.text_element_style.link, { url: 'https://example.com' });
  assert.equal(elements[2].text_run.text_element_style.italic, true);
  assert.ok(text(original.blocks[0].text.elements).includes(pair.start));
});

test('handles multiple highlights, heading and table-cell child blocks without styling unrelated code', () => {
  const note = prepareMarkdown('==一== 和 ==二==', 'Test');
  const [a, b] = note.highlights;
  const output = applyHighlights(converted([
    block('h', [run(a.start + '一' + a.end)], 'heading1'),
    { block_id: 'table', block_type: 31, children: ['cell'], table: { property: { row_size: 1, column_size: 1 } } },
    { block_id: 'cell', block_type: 32, children: ['p'], table_cell: {} },
    block('p', [run('和' + b.start + '二' + b.end)]),
    { block_id: 'c', block_type: 14, code: { elements: [run('==代码==')] } },
  ]), note.highlights);
  assert.equal(text(output.blocks[0].heading1.elements), '一');
  assert.equal(output.blocks[3].text.elements[1].text_run.text_element_style.background_color, 3);
  assert.equal(output.blocks[4].code.elements[0].text_run.content, '==代码==');
});

test('missing or crossed conversion markers fail before creating or replacing documents', async () => {
  const note = prepareMarkdown('==内容==', 'Test');
  assert.throws(() => applyHighlights(converted([block('p', [run('内容')])]), note.highlights), /未保留全部/);
  const [pair] = note.highlights;
  assert.throws(() => applyHighlights(converted([block('p', [run(pair.start + '内容')]), block('q', [run(pair.end)])]), note.highlights), /块边界/);
  for (const method of ['publish', 'update']) {
    const calls = [];
    const client = new FeishuClient(async (request) => {
      calls.push(request);
      if (request.url.endsWith('/token')) return { status: 200, json: { code: 0, access_token: 'test-token' } };
      return { status: 200, json: { code: 0, data: converted([block('p', [run('内容')])]) } };
    }, { appId: 'cli_test', appSecret: 'fake' });
    await assert.rejects(() => client[method]({ ...note, title: 'Test', assets: [], origin: 'https://example.feishu.cn', url: 'https://example.feishu.cn/docx/id' }), /未保留全部/);
    assert.equal(calls.length, 2);
    assert.ok(calls.every((r) => !['PATCH', 'DELETE'].includes(r.method)));
  }
});

test('publishing sends native highlight styles and no markers to Feishu', async () => {
  const note = prepareMarkdown('==高亮==', 'Test');
  const pair = note.highlights[0];
  let write;
  const client = new FeishuClient(async (request) => {
    const ok = (data) => ({ status: 200, json: { code: 0, data } });
    const path = new URL(request.url).pathname;
    if (path.endsWith('/token')) return { status: 200, json: { code: 0, access_token: 'test-token' } };
    if (path.endsWith('/convert')) return ok(converted([block('p', [run(pair.start + '高亮' + pair.end)])]));
    if (path.endsWith('/documents')) return ok({ document: { document_id: 'doc1' } });
    if (path.endsWith('/descendant')) { write = JSON.parse(request.body); return ok({}); }
    if (path.endsWith('/members')) return ok({});
    assert.fail(path);
  }, { appId: 'cli_test', appSecret: 'fake' });
  await client.publish({ ...note, title: 'Test', origin: 'https://example.feishu.cn', collaborator: { member_type: 'email', member_id: 'me@example.com' } });
  const elements = write.descendants[0].text.elements;
  assert.equal(text(elements), '高亮');
  assert.equal(elements[0].text_run.text_element_style.background_color, 3);
  assert.ok(!JSON.stringify(write).includes('⟦fh-'));
});

test('updating the linked document sends native highlight styles before removing old content', async () => {
  const note = prepareMarkdown('==更新内容==', 'Test');
  const pair = note.highlights[0];
  let revision = 1, removed = false;
  let roots = ['old'];
  const client = new FeishuClient(async (request) => {
    const path = new URL(request.url).pathname;
    const ok = (data) => ({ status: 200, json: { code: 0, data } });
    if (path.endsWith('/token')) return { status: 200, json: { code: 0, access_token: 'test-token' } };
    if (path.endsWith('/convert')) return ok(converted([block('p', [run(pair.start + '更新内容' + pair.end)])]));
    if (request.method === 'GET' && path.endsWith('/documents/id')) return ok({ document: { revision_id: revision, title: 'Test' } });
    if (request.method === 'GET' && path.endsWith('/blocks/id')) return ok({ block: { children: [...roots] } });
    if (path.endsWith('/descendant')) {
      const elements = JSON.parse(request.body).descendants[0].text.elements;
      assert.equal(text(elements), '更新内容');
      assert.equal(elements[0].text_run.text_element_style.background_color, 3);
      roots.push('new');
      return ok({ document_revision_id: ++revision, block_id_relations: [{ temporary_block_id: 'p', block_id: 'new' }] });
    }
    if (path.endsWith('/batch_delete')) { roots.shift(); removed = true; return ok({ document_revision_id: ++revision }); }
    assert.fail(path);
  }, { appId: 'cli_test', appSecret: 'fake' });
  client.waitForEdit = async () => {};
  assert.equal(await client.update({ ...note, title: 'Test', origin: 'https://example.feishu.cn', url: 'https://example.feishu.cn/docx/id' }), 'https://example.feishu.cn/docx/id');
  assert.equal(removed, true);
  assert.deepEqual(roots, ['new']);
});


test('bare and angle-bracket autolink destinations containing equals remain unchanged', () => {
  const note = prepareMarkdown('https://example.com/a==b==c\n\n<https://example.com/a==b==c>\n\n[正常链接](https://example.com/a==b==c)', 'Test');
  assert.equal(note.highlights.length, 0);
  assert.match(note.markdown, /https:\/\/example.com\/a==b==c/);
});

test('explicit highlight may include inline code without interpreting delimiters inside that code', () => {
  const note = prepareMarkdown('==重点 `a == b` 内容==', 'Test');
  assert.equal(note.highlights.length, 1);
  assert.match(note.markdown, /`a == b`/);
});
