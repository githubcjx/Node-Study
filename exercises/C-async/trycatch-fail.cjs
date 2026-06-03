// C.16 → C.21 预告：try/catch 能抓住"异步回调"里的错误吗？
const fs = require('node:fs');

console.log('--- 实验 A：try/catch 包住一个【同步】会抛错的操作 ---');
try {
  // readFileSync 是同步版本，失败会直接 throw
  fs.readFileSync('./不存在.txt', 'utf8');
} catch (e) {
  console.log('  ✅ 同步错误被 catch 抓到了:', e.code);
}

console.log('\n--- 实验 B：try/catch 包住一个【异步】回调里抛的错误 ---');
try {
  fs.readFile('./也不存在.txt', 'utf8', (err, data) => {
    // 假设我们"忘了"写 if(err) return，直接当没事发生而抛错
    if (err) throw err;   // 在回调内部 throw
    console.log(data);
  });
} catch (e) {
  console.log('  ✅ 异步错误被 catch 抓到了:', e.code);
}

console.log('\n--- 同步代码结束。注意观察实验 B 的 throw 去哪了 ---');
