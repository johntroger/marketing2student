import { expect, test } from 'vitest';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const script = path.resolve('scripts/publish-marketing-news.mjs');
const source = path.resolve('content/news-incoming/tin-marketing-ngay-2026-12-13');

function sandbox({ onTestFinished }) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'm2s-news-test-'));
  onTestFinished(() => fs.rmSync(cwd, { recursive: true, force: true }));
  const catalog = path.join(cwd, 'src/data/marketingNewsCatalog.json');
  fs.mkdirSync(path.dirname(catalog), { recursive: true });
  function add(date, edit = () => {}) {
    const slug = 'tin-marketing-ngay-' + date;
    const dir = path.join(cwd, 'content/news-incoming', slug);
    fs.cpSync(source, dir, { recursive: true });
    const file = path.join(dir, 'meta.json');
    const m = JSON.parse(fs.readFileSync(file, 'utf8'));
    m.slug = slug;
    m.status = 'ready';
    m.published_at = date + 'T08:00:00+07:00';
    m.news_meta.period_key = date;
    m.news_meta.period_range = { from: date, to: date };
    edit(m, dir);
    fs.writeFileSync(file, JSON.stringify(m));
    return slug;
  }
  function run(...args) {
    return spawnSync(process.execPath, [script, ...args], { cwd, encoding: 'utf8' });
  }
  return { add, run, cwd, read: () => JSON.parse(fs.readFileSync(catalog, 'utf8')) };
}

test('full publication is repeatable and partial runs cannot erase the archive', ctx => {
  const { add, run, read } = sandbox(ctx);
  const first = add('2026-12-12');
  const second = add('2026-12-13');
  expect(run('--apply').status).toBe(0);
  expect(run('--apply').status).toBe(0);
  const before = read();
  expect(before.items.map(i => i.slug)).toEqual([second, first]);
  expect(run('--apply', '--slug=' + second).status).toBe(1);
  expect(run('--check', '--slug=absent').status).toBe(1);
  add('2026-12-12', m => { m.status = 'draft'; });
  expect(run('--apply').status).toBe(1);
  expect(read()).toEqual(before);
});

test('new editions require Chinese and preserve existing Chinese content on rebuild', ctx => {
  const { add, run, cwd, read } = sandbox(ctx);
  const old = add('2026-12-13');
  expect(run('--apply').status).toBe(0);
  const catalogPath = path.join(cwd, 'src/data/marketingNewsCatalog.json');
  const bodyPath = path.join(cwd, 'public/news-content', old + '.json');
  const catalog = read();
  catalog.items[0].zh = { title: '旧版中文' };
  fs.writeFileSync(catalogPath, JSON.stringify(catalog));
  const body = JSON.parse(fs.readFileSync(bodyPath, 'utf8'));
  body.zh = { body_html: '<p>旧内容</p>' };
  fs.writeFileSync(bodyPath, JSON.stringify(body));
  expect(run('--apply').status).toBe(0);
  expect(read().items[0].zh).toEqual({ title: '旧版中文' });
  expect(JSON.parse(fs.readFileSync(bodyPath, 'utf8')).zh).toEqual({ body_html: '<p>旧内容</p>' });
  add('2026-12-21');
  const result = run('--check');
  expect(result.status).toBe(1);
  expect(result.stderr).toContain('body.zh.html');
  expect(result.stderr).toContain('title.zh');
});

test('publishes complete Chinese metadata, charts and body', ctx => {
  const { add, run, cwd, read } = sandbox(ctx);
  const slug = add('2026-12-21', (m, dir) => {
    const addZh = value => {
      if (!value || typeof value !== 'object') return;
      if (Array.isArray(value)) return value.forEach(addZh);
      if ('vi' in value && 'en' in value) {
        if (typeof value.en === 'string') value.zh = '营销资讯中文版本内容完整信息';
        else if (Array.isArray(value.en)) value.zh = value.en.map(() => '中文');
      }
      for (const v of Object.values(value)) addZh(v);
    };
    addZh(m);
    m.faq.zh = [{ q: '什么是营销？', a: '这是营销资讯。' }];
    m.citations.zh = m.citations.en.map(x => ({ ...x, publisher: '来源', title: '营销资讯' }));
    m.quiz.zh = { prompt: '哪个答案正确？', options: ['第一项', '第二项', '第三项'], correctIndex: m.quiz.vi.correctIndex, explanation: '这是正确答案。' };
    const anchors = m.charts.map(c => `<figure data-m2s-chart="${c.id}"></figure>`).join('');
    fs.writeFileSync(path.join(dir, 'body.zh.html'), '<h2>越南</h2><h3>新闻</h3><p>新闻内容。</p><h2>国际</h2><h3>新闻</h3><p>国际内容。</p>' + anchors + '<h2>即将举行的营销活动</h2><p>暂无已核实开放报名的活动。</p>');
    for (const [lang, message] of [['vi', 'Chưa có sự kiện nào được xác minh là đang mở đăng ký.'], ['en', 'No upcoming events with open registration could be verified.']]) {
      const file = path.join(dir, `body.${lang}.html`);
      const body = fs.readFileSync(file, 'utf8');
      fs.writeFileSync(file, body.slice(0, body.lastIndexOf('</h2>') + 5) + '<p>' + message + '</p>');
    }
  });
  const result = run('--apply');
  expect(result.stderr).toBe('');
  expect(result.status).toBe(0);
  expect(read().items[0].zh.title).toContain('营销');
  const body = JSON.parse(fs.readFileSync(path.join(cwd, 'public/news-content', slug + '.json'), 'utf8'));
  expect(body.zh.body_html).toContain('越南');
  expect(body.zh.charts).toHaveLength(2);
  expect(body.zh.quiz.correctIndex).toBe(body.vi.quiz.correctIndex);
});

test('daily event links must match and an explicit no-events notice is allowed', ctx => {
  const { add, run } = sandbox(ctx);
  const date = '2026-12-14';
  add(date, (_, dir) => {
    const file = path.join(dir, 'body.en.html');
    const html = fs.readFileSync(file, 'utf8');
    fs.writeFileSync(file, html.replace(/href="[^"]+"(?=>Register )/, 'href="https://example.org/other"'));
  });
  expect(run('--check').stderr).toContain('Liên kết đăng ký VI và EN');
  add(date, (_, dir) => {
    for (const lang of ['vi', 'en']) {
      const file = path.join(dir, 'body.' + lang + '.html');
      const html = fs.readFileSync(file, 'utf8');
      const empty = lang === 'vi'
        ? 'Chưa có sự kiện nào được xác minh là đang mở đăng ký.'
        : 'No upcoming events with open registration could be verified.';
      fs.writeFileSync(file, html.slice(0, html.lastIndexOf('</h2>') + 5) + '<p>' + empty + '</p>');
    }
  });
  expect(run('--check').status).toBe(0);
});

test('rejects incomplete bilingual editions before publishing', ctx => {
  const { add, run } = sandbox(ctx);
  add('2026-12-13', (m, dir) => {
    delete m.citations.vi;
    delete m.faq.en;
    m.quiz.en.correctIndex = 99;
    fs.writeFileSync(path.join(dir, 'body.en.html'), '<p>Missing sections</p>');
  });
  const result = run('--check');
  expect(result.status).toBe(1);
  for (const field of ['citations.vi', 'faq.en', 'quiz.en', 'International', 'Vietnam']) {
    expect(result.stderr).toContain(field);
  }
});
