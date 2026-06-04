// D.26: 密码存储的正确姿势 —— salt(盐) + 慢哈希(scrypt)
import { createHash, scryptSync, randomBytes } from 'node:crypto';
import { performance } from 'node:perf_hooks';

// ❌ 反面1:plain SHA-256 —— 确定性(同密码 → 同 hash)
console.log('=== ❌ plain SHA-256:错误做法 ===');
const h1 = createHash('sha256').update('hunter2').digest('hex');
const h2 = createHash('sha256').update('hunter2').digest('hex');
console.log('hunter2 第一次 →', h1.slice(0, 32), '...');
console.log('hunter2 第二次 →', h2.slice(0, 32), '...');
console.log('→ 两次一模一样 → 攻击者用「彩虹表」(预存的 常见密码→hash 对照表)可秒查');

// ❌ 反面2:SHA-256 快得吓人 → 暴力破解友好
let t = performance.now();
for (let i = 0; i < 100000; i++) createHash('sha256').update('p' + i).digest();
console.log(`\nSHA-256 算 10 万次仅 ${(performance.now() - t).toFixed(0)} ms → 对攻击者太友好`);

// ✅ 正确:salt(随机盐) + scrypt(慢哈希)
console.log('\n=== ✅ 正确做法:salt + scrypt ===');
function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');                 // 每个用户独立随机盐
  const hash = scryptSync(password, salt, 64).toString('hex');  // 慢哈希
  return `${salt}:${hash}`;                                     // 盐 + hash 一起存进库
}
const userA = hashPassword('hunter2');
const userB = hashPassword('hunter2'); // 故意用同一个密码
console.log('用户A 存:', userA.slice(0, 45), '...');
console.log('用户B 存:', userB.slice(0, 45), '...');
console.log('→ 同样的密码 hunter2,因盐不同 → 存进库的 hash 完全不同(彩虹表失效)');

t = performance.now();
scryptSync('hunter2', 'anysalt', 64);
console.log(`\nscrypt 算 1 次就要 ${(performance.now() - t).toFixed(1)} ms → 「故意慢」,暴力破解极不划算`);

// 登录校验:用同一个盐重算,比 hash —— 从不"解密"
console.log('\n=== 登录校验(从不解密,只比对)===');
function verify(password, stored) {
  const [salt, hash] = stored.split(':');
  const test = scryptSync(password, salt, 64).toString('hex');
  return hash === test; // ⚠️ 生产用 crypto.timingSafeEqual 防「时序攻击」
}
console.log('输对 hunter2 →', verify('hunter2', userA));
console.log('输错 wrongpw →', verify('wrongpw', userA));
