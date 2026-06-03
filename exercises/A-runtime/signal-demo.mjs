import process from 'node:process';

console.log(`进程启动，PID = ${process.pid}`);
console.log('现在按 Ctrl+C 试试，看看会发生什么...\n');

// 拦截 SIGINT 信号（Ctrl+C 发的就是它）
process.on('SIGINT', () => {
  console.log('\n📨 收到 SIGINT 信号！我没有立刻死。');
  console.log('🧹 正在做清理工作...（想象：关数据库连接、存状态、处理完手上的请求）');

  setTimeout(() => {
    console.log('✅ 清理完成，现在优雅退出。');
    process.exit(0);
  }, 1500);
});

// 让进程一直活着（否则脚本一跑完就退出了，没机会按 Ctrl+C）
setInterval(() => {
  console.log('...服务运行中...');
}, 1000);
