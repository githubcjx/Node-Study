import { readFile } from 'node:fs/promises';
import path from 'node:path';

const file = path.join(import.meta.dirname, 'path-demo', 'data.txt');

// ① 不指定编码 → 得到 Buffer（原始字节）
const raw = await readFile(file);
console.log('不指定编码：');
console.log('  类型:', raw.constructor.name);
console.log('  内容:', raw);
console.log('  是 Uint8Array 吗?', raw instanceof Uint8Array);

console.log();

// ② 指定 'utf8' → 得到字符串（Node 帮你把字节解码成文本）
const text = await readFile(file, 'utf8');
console.log("指定 'utf8'：");
console.log('  类型:', typeof text);
console.log('  内容:', text.trim());
