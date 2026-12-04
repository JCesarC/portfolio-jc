// Uploads ../media/ (gitignored) to the media bucket created by `npm run deploy`.
// Keys mirror the folder layout, e.g. media/archive/comandero.mp4 -> archive/comandero.mp4,
// which is the path used in the content frontmatter (`video:` / `poster:`).
// Usage: AWS_PROFILE=jcc-macro npm run media:sync [-- --dryrun]
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const outputsFile = new URL('../cdk-outputs.json', import.meta.url);
const mediaDir = new URL('../../media/', import.meta.url).pathname;

if (!existsSync(outputsFile)) {
  console.error('cdk-outputs.json not found. Run `npm run deploy` first.');
  process.exit(1);
}
const outputs = JSON.parse(readFileSync(outputsFile, 'utf8'))['Portfolio-Media'];
const bucket = outputs?.MediaBucketName;
if (!bucket) {
  console.error('MediaBucketName missing from cdk-outputs.json.');
  process.exit(1);
}

const args = [
  's3',
  'sync',
  mediaDir,
  `s3://${bucket}/`,
  '--exclude',
  '.*',
  '--exclude',
  '*/.*',
  // Files keep their key forever; replacing one means a new name (e.g. comandero-v2.mp4).
  '--cache-control',
  'public, max-age=31536000, immutable',
  ...process.argv.slice(2),
];
const { status } = spawnSync('aws', args, { stdio: 'inherit' });
if (status === 0) console.log(`\nMedia base URL: ${outputs.MediaBaseUrl}`);
process.exit(status ?? 1);
