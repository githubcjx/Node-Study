// D.24：路径穿越攻击(Path Traversal)与防御 —— 后端处理"用户给的路径"必修课
import path from 'node:path';

// 你的上传目录 = 白名单根。用户的文件只许待在这里面。
const UPLOAD_DIR = path.resolve('uploads');
console.log('上传根目录 =', UPLOAD_DIR);

// ❌ 危险版:直接相信用户给的文件名,拼了就用
function naive(userFilename) {
  return path.join(UPLOAD_DIR, userFilename);
}

// ✅ 安全版:拼完 resolve 成绝对路径,再确认它"还关在" UPLOAD_DIR 里
function safe(userFilename) {
  const target = path.resolve(UPLOAD_DIR, userFilename);
  // 注意拼上 path.sep:防止 uploads-evil 这种"前缀碰巧相同"的旁目录蒙混过关
  if (target !== UPLOAD_DIR && !target.startsWith(UPLOAD_DIR + path.sep)) {
    throw new Error(`越界访问被拒绝: "${userFilename}"`);
  }
  return target;
}

// ---- 正常请求 ----
console.log('\n=== 正常文件名: avatar.png ===');
console.log('naive →', naive('avatar.png'));
console.log('safe  →', safe('avatar.png'), '✅ 放行');

// ---- 攻击:用 ../ 逃出上传目录 ----
const attack = '../../Windows/System32/drivers/etc/hosts';
console.log('\n=== 攻击: ' + attack + ' ===');
console.log('naive →', naive(attack), '  ⚠️ 已逃出 uploads,够到系统文件!');
try {
  safe(attack);
} catch (e) {
  console.log('safe  → ⛔', e.message);
}

// ---- 另一种等价的判定写法:path.relative ----
console.log('\n=== 防御写法 2: path.relative ===');
function isInside(base, target) {
  const rel = path.relative(base, target);
  // rel 以 '..' 开头 或 是绝对路径 → 说明 target 在 base 外面
  return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel);
}
console.log("relative 判定 avatar.png  →", isInside(UPLOAD_DIR, path.resolve(UPLOAD_DIR, 'avatar.png')));
console.log("relative 判定 ../../hosts →", isInside(UPLOAD_DIR, path.resolve(UPLOAD_DIR, attack)));
