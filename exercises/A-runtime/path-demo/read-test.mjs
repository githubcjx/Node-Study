import process from 'node:process';
import { readFile } from 'node:fs/promises';

console.log('当前工作目录 process.cwd() =', process.cwd());
console.log('尝试读取相对路径 ./data.txt ...\n');

try {
  const content = await readFile('./data.txt', 'utf8');
  console.log('✅ 读到了:', content.trim());
} catch (err) {
  console.log('❌ 读不到 ./data.txt，错误码:', err.code);
}
