import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'public');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const name of ['index.html', 'styles.css', 'app.js', 'home.css', 'article.css', 'article.js', 'polish.css', 'effects.js', 'carousel.js', 'assets', 'dich-vu-xin-giay-phep-an-toan-thuc-pham-vsattp-uy-tin-tron-goi', 'dich-vu-tu-van-va-thuc-hien-thu-tuc-thua-ke-bat-dong-san']) {
  await cp(path.join(root, name), path.join(output, name), { recursive: true });
}
console.log('Built static site into public/.');
