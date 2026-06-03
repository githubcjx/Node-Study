import process from 'node:process';

// 模拟一个"稍后才完成"的异步操作
// 想象这是：写日志到文件、把最后一条数据存进数据库、发送一个网络请求
setTimeout(() => {
  console.log('💾 重要数据已保存！（这行如果没打印 = 数据丢了）');
}, 100);

console.log('准备退出...');

process.exit(0);  // ⚠️ 立刻退出 —— 上面那个 setTimeout 还没到 100ms

console.log('这行也不会执行（exit 之后的同步代码也被切断）');
