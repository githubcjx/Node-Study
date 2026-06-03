// C.18 — "忘写 await" 的三种危害，从"显眼"到"致命"

// ---------- 危害① 显眼型：算出 NaN ----------
async function getPrice() { return 100; }
const price = getPrice();              // 忘了 await
console.log('① price * 2 =', price * 2);   // NaN —— 一眼能发现

// ---------- 危害② 致命型：权限判断永远为真 ----------
async function hasPermission(user) {
  // 假设这里查数据库，返回 true/false
  return false;                         // 这个用户【没有】权限
}

async function deleteAccount(user) {
  // ⚠️ 忘了 await：if 里是个 Promise 对象，而【对象永远 truthy】
  if (hasPermission(user)) {
    console.log('② 💀 执行了删除！（但这个用户根本没权限）');
  } else {
    console.log('② 安全：拒绝了无权限用户');
  }
}
await deleteAccount('黑客');

// ---------- 危害③ 静默型：错误被吞，进程稍后才崩 ----------
async function saveToDB() {
  throw new Error('数据库连接失败');
}
function handleRequest() {
  saveToDB();                           // 忘了 await，reject 没人接
  console.log('③ 接口返回 200 成功（其实根本没存进去！）');
}
handleRequest();
