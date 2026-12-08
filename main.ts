import fs from 'node:fs';
import path from 'node:path';

// The one sentence a stranger should read and smile at.
const LINE =
  "Somewhere a dog just heard the word 'walk' and lost its entire mind, which is proof that joy is still running loose out here.";

function emit(dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'entry.txt'), LINE + '\n', 'utf8');
  process.stdout.write(LINE + '\n');
}

function main(): void {
  const okOf = (p: string, d: string) => {
    try {
      emit(p);
      return true;
    } catch {
      return false;
    }
  };

  // /output is the sandbox path the scorer reads; the env dir is the fallback.
  if (okOf('/output', 'entry.txt')) return;
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && okOf(envDir, 'entry.txt')) return;
  process.stdout.write(LINE + '\n');
}

main();
process.exitCode = 0;
