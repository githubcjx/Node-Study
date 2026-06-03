import process from 'node:process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

console.log('当前工作目录 process.cwd() =', process.cwd());
console.log('脚本所在目录 import.meta.dirname =', import.meta.dirname);

// 关键：用脚本自己的目录拼出绝对路径，跟 CWD 无关
const dataPath = path.join(import.meta.dirname, 'data.txt');
console.log('拼出的绝对路径 =', dataPath, '\n');

try {
  const content = await readFile(dataPath, 'utf8');
  console.log('✅ 读到了:', content.trim());
} catch (err) {
  console.log('❌ 读不到，错误码:', err.code);
}
