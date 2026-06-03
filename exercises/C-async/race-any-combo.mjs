// C.19 综合：race（超时）+ any（主备兜底）组合
// 每个库查询自带 3s 超时；主备谁先成功用谁，全挂才报错

function query(name, ms, fail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) reject(new Error(`${name} 报错`));
      else resolve(`${name} 的数据`);
    }, ms);
  });
}

// race 积木：给任意 Promise 加超时
function withTimeout(promise, ms, label) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error(`${label} 超时(${ms}ms)`)), ms)
  );
  return Promise.race([promise, timeout]);
}

// 场景①：主库正常（1s 返回）→ 直接用主库
console.log('=== 场景① 主库正常 ===');
try {
  const data = await Promise.any([
    withTimeout(query('主库', 1000), 3000, '主库'),
    withTimeout(query('备库', 1500), 3000, '备库'),
  ]);
  console.log('拿到:', data, '\n');
} catch (e) { console.log('全挂:', e, '\n'); }

// 场景②：主库挂了(500ms 报错)，备库正常 → any 自动切备库
console.log('=== 场景② 主库挂，备库顶上 ===');
try {
  const data = await Promise.any([
    withTimeout(query('主库', 500, true), 3000, '主库'),
    withTimeout(query('备库', 1200), 3000, '备库'),
  ]);
  console.log('拿到:', data);
} catch (e) { console.log('全挂:', e); }
