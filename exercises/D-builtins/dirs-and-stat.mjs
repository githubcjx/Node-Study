// D.23：目录操作 + 文件信息 stat
import { mkdir, writeFile, readdir, stat, rm } from 'node:fs/promises';

// ---- 建目录：recursive: true 自动建多层、且已存在不报错 ----
await mkdir('playground/sub', { recursive: true });
console.log('✅ 目录已建（recursive 多层 + 幂等）');

await writeFile('playground/a.txt', 'hello');
await writeFile('playground/b.json', '{}');

// ---- readdir：列出目录内容 ----
const names = await readdir('playground');
console.log('readdir 列出名字:', names);  // ['a.txt', 'b.json', 'sub']

// withFileTypes: 拿到 Dirent 对象，能判断是文件还是目录
const entries = await readdir('playground', { withFileTypes: true });
for (const e of entries) {
  console.log(`  ${e.name} → ${e.isDirectory() ? '目录' : '文件'}`);
}

// ---- stat：文件元信息 ----
const s = await stat('playground/a.txt');
console.log('stat a.txt:');
console.log('  是文件吗:', s.isFile());      // true
console.log('  是目录吗:', s.isDirectory()); // false
console.log('  字节大小:', s.size);          // 5
console.log('  最后修改:', s.mtime);         // 修改时间

// ---- 清理：rm recursive 删整个目录树 ----
await rm('playground', { recursive: true, force: true });
console.log('✅ 已清理');
