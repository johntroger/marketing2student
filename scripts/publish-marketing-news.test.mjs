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
  return { add, run, read: () => JSON.parse(fs.readFileSync(catalog, 'utf8')) };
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
