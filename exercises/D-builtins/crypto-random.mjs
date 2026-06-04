// D.26: 安全随机数 —— crypto vs Math.random
import { randomBytes, randomUUID, randomInt } from 'node:crypto';

// ❌ Math.random():伪随机,可预测 —— 绝不能用于安全场景
console.log('Math.random():', Math.random());
console.log('  ↑ 伪随机(PRNG),攻击者能从历史值反推未来值 → 禁止用于 token / salt / 密钥');

// ✅ crypto.randomBytes(n):密码学安全的随机字节
console.log('\nrandomBytes(16) → hex      :', randomBytes(16).toString('hex'));        // 适合做盐
console.log('randomBytes(32) → base64url :', randomBytes(32).toString('base64url'));   // 适合做 token(URL 安全)

// ✅ crypto.randomUUID():安全的 UUID v4(Node 14.17+)
console.log('\nrandomUUID():', randomUUID(), '← 适合记录ID / 请求ID');
console.log('randomUUID():', randomUUID(), '← 每次都不同');

// ✅ crypto.randomInt(min, max):安全随机整数(无「取模偏差」)
console.log('\nrandomInt(100000, 999999):', randomInt(100000, 999999), '← 适合 6 位短信验证码');
