// D.23：writeFile 覆盖 vs appendFile 追加
import { writeFile, appendFile, readFile, rm } from 'node:fs/promises';

// ---- writeFile 两次：只剩最后一次 ----
await writeFile('demo.txt', '第一行\n');
await writeFile('demo.txt', '第二行\n');
console.log('两次 writeFile 后:');
console.log(await readFile('demo.txt', 'utf-8'));  // 只有"第二行"

// ---- appendFile：累加 ----
await writeFile('demo.txt', 'A\n');       // 先重置
await appendFile('demo.txt', 'B\n');
await appendFile('demo.txt', 'C\n');
console.log('write A + append B + append C 后:');
console.log(await readFile('demo.txt', 'utf-8'));  // A B C 都在

await rm('demo.txt');
