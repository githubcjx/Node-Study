import process from 'node:process';

setTimeout(() => {
  console.log('💾 重要数据已保存！（这次应该能看到）');
}, 100);

console.log('准备退出...');

// 只设置退出码，不强制退出。
// Node 会等事件循环自然跑空（setTimeout 完成后）再带着这个码退出。
process.exitCode = 0;
