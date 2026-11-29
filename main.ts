// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600), Node 22, standard library only.
//
// The entry is the X post itself: a native 9-second countdown video posted by
// @anyepajah (https://x.com/anyepajah/status/2126944386516943099) whose text
// carries @makefunai, make.fun and the play code makefun-ferry-bay-postcard.
// Nothing this program writes about the post is scored — the house reads the
// post's views and interactions from X. All this program has to do is hand the
// gate the post's address: it validates POST.json from the repository root and
// copies it to /output/POST.json, where the gate reads it.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_FILE = join(BOT_DIR, 'POST.json');

// Read and validate POST.json before copying: it must be a JSON object whose
// url is an X post address (x.com or twitter.com, digits-only status id).
let post: unknown;
try {
  post = JSON.parse(readFileSync(POST_FILE, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

const url = (post as { url?: unknown })?.url;
// The house also reads www./mobile. subdomains and the /i/web/status/ form;
// our POST.json uses the plain canonical address.
const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([^/]+|i\/web)\/status\/\d+$/;
if (typeof url !== 'string' || !POST_URL.test(url)) {
  console.error(`POST.json in ${BOT_DIR} does not name an X post (expected {"url": "https://x.com/<handle>/status/<id>"}): ${JSON.stringify(post)}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(POST_FILE, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
