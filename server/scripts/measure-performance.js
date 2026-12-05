// Measures NFR-05 on this computer: a feed page of 20 posts must load in
// under 2 seconds and a thread of 100 replies in under 3 seconds.
// Usage: npm run perf -w server
// It uses a throwaway database and folders, like the tests, so it never
// touches real data. The times are for the API request, measured from the
// moment it is sent until the whole response has arrived.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir, cpus } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'vt-perf-'));
process.env.VT_DB_FILE = join(dir, 'perf.db');
process.env.VT_AUDIO_DIR = join(dir, 'audio');
process.env.VT_PHOTO_DIR = join(dir, 'photos');

const { createApp } = await import('../src/app.js');
const { db } = await import('../src/db.js');

const RUNS = 20;
const server = createApp().listen(0);
await new Promise((r) => server.once('listening', r));
const base = `http://localhost:${server.address().port}/api`;

// A small client that keeps one user's session cookie.
function client() {
  let cookie = '';
  return async (method, path, body) => {
    const opts = { method, headers: { cookie } };
    if (body instanceof FormData) opts.body = body;
    else if (body) {
      opts.body = JSON.stringify(body);
      opts.headers['content-type'] = 'application/json';
    }
    const res = await fetch(base + path, opts);
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const data = await res.json();
    if (!res.ok) throw new Error(`${method} ${path}: ${data.error}`);
    return data;
  };
}

// A fake 45-second recording, like the ones the tests use.
function recording(title) {
  const form = new FormData();
  form.append('audio', new Blob([new Uint8Array(20000).fill(7)], { type: 'audio/webm' }), 'rec');
  form.append('durationSeconds', '45');
  if (title) {
    form.append('title', title);
    form.append('topicIds', '1');
  }
  return form;
}

async function time(call) {
  const times = [];
  for (let i = 0; i < RUNS; i++) {
    const start = performance.now();
    await call();
    times.push(performance.now() - start);
  }
  times.sort((a, b) => a - b);
  return { median: times[Math.floor(RUNS / 2)], slowest: times[RUNS - 1] };
}

try {
  const a = client();
  const b = client();
  await a('POST', '/auth/register', { username: 'perf_a', email: 'a@perf.test', password: 'password1' });
  await b('POST', '/auth/register', { username: 'perf_b', email: 'b@perf.test', password: 'password1' });

  // 40 original posts, so the feed has two full pages.
  for (let i = 1; i <= 40; i++) await (i % 2 ? a : b)('POST', '/posts', recording(`Perf post ${i}`));

  // One conversation with 100 replies: each new reply answers a random earlier
  // post in the thread, so the tree has many levels and branches.
  const { post: root } = await a('POST', '/posts', recording('Long conversation'));
  const ids = [root.id];
  for (let i = 0; i < 100; i++) {
    const parent = ids[Math.floor(Math.random() * ids.length)];
    const { post } = await (i % 2 ? a : b)('POST', `/posts/${parent}/replies`, recording());
    ids.push(post.id);
  }

  const { posts } = await a('GET', '/posts/feed?page=1');
  const { tree } = await a('GET', `/posts/${root.id}/thread`);
  const count = (node) => node.children.reduce((n, c) => n + count(c), 1);

  const feed = await time(() => a('GET', '/posts/feed?page=1'));
  const thread = await time(() => a('GET', `/posts/${root.id}/thread`));

  const ms = (x) => `${x.toFixed(1)} ms`;
  console.log(`Computer: ${cpus()[0]?.model ?? 'unknown'}, Node ${process.version}`);
  console.log(`Each request was timed ${RUNS} times.\n`);
  console.log(`Feed page (${posts.length} posts): median ${ms(feed.median)}, slowest ${ms(feed.slowest)}, limit 2000 ms ${feed.slowest < 2000 ? 'PASS' : 'FAIL'}`);
  console.log(`Thread (${count(tree) - 1} replies): median ${ms(thread.median)}, slowest ${ms(thread.slowest)}, limit 3000 ms ${thread.slowest < 3000 ? 'PASS' : 'FAIL'}`);
} finally {
  server.close();
  db.close();
  try {
    rmSync(dir, { recursive: true, force: true });
  } catch {
    // If Windows still holds the folder, leave it in the temp folder; it is harmless.
  }
}
