// C.21：没人处理的 Promise rejection 会怎样？
// 现代 Node（15+）默认：unhandledRejection → 进程崩溃（非 0 退出码）

async function saveOrder() {
  throw new Error('数据库写入失败');
}

saveOrder(); // ⚠️ 没 await、没 .catch、没 try/catch —— rejection 没人接

console.log('① 同步代码：这行会执行吗？');
console.log('② 同步代码：进程会继续活着吗？');

// 用一个定时器看看进程 1 秒后还在不在
setTimeout(() => {
  console.log('③ 1 秒后：如果你看到这行，说明进程还活着');
}, 1000);
