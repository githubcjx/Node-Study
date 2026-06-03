// C.19 — Promise.all vs Promise.allSettled
// 三个任务：A 成功、B 失败、C 成功

function ok(name, ms) {
  return new Promise((res) => setTimeout(() => res(`${name} 成功`), ms));
}
function fail(name, ms) {
  return new Promise((_, rej) => setTimeout(() => rej(new Error(`${name} 失败了`)), ms));
}

// ---------- Promise.all ----------
console.log('=== Promise.all（B 会失败）===');
try {
  const results = await Promise.all([ok('A', 100), fail('B', 50), ok('C', 100)]);
  console.log('  全部结果:', results);
} catch (err) {
  console.log('  ❌ 整个 catch 抓到:', err.message);
  console.log('  ⚠️ 注意：A 和 C 的成功结果，你一个都没拿到');
}

// ---------- Promise.allSettled ----------
console.log('\n=== Promise.allSettled（同样 B 失败）===');
const settled = await Promise.allSettled([ok('A', 100), fail('B', 50), ok('C', 100)]);
console.log('  每一项的状态都拿得到：');
settled.forEach((r, i) => {
  if (r.status === 'fulfilled') {
    console.log(`    [${i}] ✅ fulfilled →`, r.value);
  } else {
    console.log(`    [${i}] ❌ rejected  →`, r.reason.message);
  }
});
