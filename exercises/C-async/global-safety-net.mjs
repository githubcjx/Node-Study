// C.21：全局兜底 —— unhandledRejection 安全网
// 正确姿势：记日志 + 优雅退出，而不是假装没事继续跑

process.on('unhandledRejection', (reason, promise) => {
  console.error('🚨 [兜底] 捕获未处理的 rejection:', reason.message);
  console.error('   → 生产环境这里应该：写错误日志、上报监控、然后优雅退出');
  // 最佳实践：记录后仍让进程退出（带非 0 码），交给 PM2/K8s 重启一个干净的进程
  process.exitCode = 1;
  // 这里不立刻 exit，给日志一点时间刷出；真实项目常配合优雅关闭
});

async function saveOrder() {
  throw new Error('数据库写入失败');
}

saveOrder(); // 漏网的 rejection

console.log('① 同步代码照常执行');

setTimeout(() => {
  console.log('③ 这次定时器触发了吗？（因为兜底没让进程立刻崩）');
}, 500);
