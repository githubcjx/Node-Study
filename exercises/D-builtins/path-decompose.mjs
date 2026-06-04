// D.24：path 的另一半 —— 把路径"拆开" + 脚本相对路径正解
import path from 'node:path';

// ---- ① 实战最高频:读"脚本旁边"的文件(呼应 A.5)----
console.log('=== 脚本相对路径正解 ===');
console.log('CWD（运行命令的目录）   =', process.cwd());
console.log('import.meta.dirname     =', import.meta.dirname); // 脚本所在目录(绝对)
// 铁律:读脚本绑定的文件,永远这样拼 —— 不受 CWD 影响,且跨平台
const configPath = path.join(import.meta.dirname, 'config.json');
console.log('锚定到脚本的绝对路径    =', configPath);

// ---- ② 把一个路径拆开 ----
const uploaded = '/var/uploads/2026/avatar.PNG'; // 假设后端拿到的上传文件路径
console.log('\n=== 拆解 ' + uploaded + ' ===');
console.log('dirname  目录部分     =', path.dirname(uploaded));  // /var/uploads/2026
console.log('basename 文件名(全)   =', path.basename(uploaded)); // avatar.PNG
console.log('extname  扩展名       =', path.extname(uploaded));  // .PNG（保留大小写）
console.log('basename 去掉扩展名   =', path.basename(uploaded, path.extname(uploaded))); // avatar

console.log('\n=== path.parse：一次性拆成对象 ===');
console.log(path.parse(uploaded)); // { root, dir, base, name, ext }

// ---- ③ extname 的几个边界(容易踩)----
console.log('\n=== extname 边界 ===');
console.log("extname('archive.tar.gz') =", JSON.stringify(path.extname('archive.tar.gz'))); // .gz（只认最后一个点）
console.log("extname('.gitignore')     =", JSON.stringify(path.extname('.gitignore')));     // ''（开头的点不算扩展名）
console.log("extname('Makefile')       =", JSON.stringify(path.extname('Makefile')));       // ''（没有点）

// ---- ④ 实战:校验上传类型 + 生成缩略图名 ----
console.log('\n=== 实战:上传校验 + 缩略图命名 ===');
const ext = path.extname(uploaded).toLowerCase(); // ⚠️ 转小写,扩展名大小写不可信
const allowed = ['.png', '.jpg', '.jpeg', '.webp'];
console.log('扩展名(小写) =', ext, '| 是否允许 =', allowed.includes(ext));

const name = path.basename(uploaded, path.extname(uploaded)); // avatar
console.log('缩略图文件名 =', `${name}.thumb${ext}`); // avatar.thumb.png
