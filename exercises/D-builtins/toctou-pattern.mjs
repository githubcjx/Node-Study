// D.23：别 "检查存在→再读"（TOCTOU 竞态 + 同步阻塞）
// 正确：直接读，用 try/catch 接 ENOENT（呼应 C.16 err.code / C.21 操作型错误）
import { readFile } from 'node:fs/promises';

async function loadConfig(path) {
  try {
    return await readFile(path, 'utf-8');   // 直接做
  } catch (err) {
    if (err.code === 'ENOENT') {            // 文件不存在 = 操作型错误，优雅兜底
      console.log(`  配置 ${path} 不存在，用默认值`);
      return '{ "default": true }';
    }
    throw err;                              // 其他错误（如权限）才往上抛
  }
}

console.log('=== 读一个存在的文件（先临时建一个）===');
const { writeFile, rm } = await import('node:fs/promises');
await writeFile('real.json', '{ "port": 3000 }');
console.log('结果:', await loadConfig('real.json'));
await rm('real.json');

console.log('\n=== 读一个不存在的文件 ===');
console.log('结果:', await loadConfig('nope.json'));
