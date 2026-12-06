import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = 'dist';
if (!existsSync(join(root, 'play/index.html'))) throw new Error('Missing game entry point');
for (const name of ['LICENSE', 'ASSETS.md', 'licenses']) {
  if (!existsSync(name)) throw new Error('Missing attribution: ' + name);
  cpSync(name, join(root, name), { recursive: true });
}
const version = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
writeFileSync(join(root, 'version.txt'), version + '\n');
writeFileSync(join(root, 'index.html'), '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/play/"><title>ELDRA — Teste</title><a href="/play/">Entrar no jogo</a></html>');
writeFileSync(join(root, 'lab.html'), '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/play/?lab=1"><title>ELDRA — Central de Treinamento</title><a href="/play/?lab=1">Abrir treinamento</a></html>');
for (const entry of ['lab', 'adventure']) {
  mkdirSync(join(root, entry), { recursive: true });
  cpSync(join(root, 'play/index.html'), join(root, entry, 'index.html'));
}
let count = 0;
function check(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) check(path);
    else {
      count++;
      if (statSync(path).size > 25 * 1024 * 1024) throw new Error('Cloudflare asset too large: ' + path);
    }
  }
}
check(root);
if (count > 20000) throw new Error('Cloudflare static asset limit exceeded');
console.log('ELDRA deployment ready:', version, count, 'files');
