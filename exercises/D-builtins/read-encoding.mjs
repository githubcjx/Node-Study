// D.23：readFile 给不给编码的区别（呼应 A.5 Buffer）
import { writeFile, readFile } from 'node:fs/promises';

// 先写一个含中文的文件
await writeFile('hello.txt', 'Hi 健身', 'utf-8');

// ① 不给编码 → Buffer（原始字节）
const buf = await readFile('hello.txt');
console.log('不给编码：', buf);                 // <Buffer 48 69 20 e5 ...>
console.log('  类型:', buf.constructor.name);    // Buffer
console.log('  字节数:', buf.length);            // 注意：中文 UTF-8 占 3 字节

// ② 给编码 → string
const str = await readFile('hello.txt', 'utf-8');
console.log('给 utf-8：', str);                  // Hi 健身
console.log('  类型:', typeof str);              // string
console.log('  字符数:', str.length);            // 字符数 ≠ 字节数

// ③ Buffer 也能手动转字符串
console.log('buf.toString():', buf.toString('utf-8'));

import { rm } from 'node:fs/promises';
await rm('hello.txt');
