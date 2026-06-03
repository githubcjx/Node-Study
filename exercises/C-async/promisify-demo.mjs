// C.20：util.promisify —— 把 error-first 回调函数自动转成返回 Promise 的函数
import { promisify } from 'node:util';

// 一个老式的 error-first 回调函数（模拟某个只给回调的老库）
function loadConfig(path, callback) {
  setTimeout(() => {
    if (path === './bad') {
      callback(new Error(`找不到配置: ${path}`)); // 失败：err 在第一位
    } else {
      callback(null, { port: 3000, from: path });  // 成功：err=null, data 在第二位
    }
  }, 300);
}

// ---- 方式①：手写包装（你刚才推导的）----
function loadConfigManual(path) {
  return new Promise((res, rej) => {
    loadConfig(path, (err, data) => {
      if (err) rej(err);
      else res(data);
    });
  });
}

// ---- 方式②：promisify 一行搞定 ----
const loadConfigAuto = promisify(loadConfig);

console.log('=== 手写版 ===');
console.log('成功:', await loadConfigManual('./good'));

console.log('\n=== promisify 版（完全等价）===');
console.log('成功:', await loadConfigAuto('./good'));

console.log('\n=== 失败路径：err 被 reject 出来，catch 能拿到 ===');
try {
  await loadConfigAuto('./bad');
} catch (e) {
  console.log('catch 抓到:', e.message); // 证明 rej(err) 把错误传出来了
}
