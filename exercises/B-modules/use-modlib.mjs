// use-modlib.mjs —— 一行同时导入 默认 + 具名
import greet, { VERSION, map } from './modlib.mjs';
//     ^^^^^   ^^^^^^^^^^^^^^
//     默认(名字随意)  具名(名字须对上)

console.log(greet('Node'));
console.log('VERSION =', VERSION);
console.log('map ->', map([1, 2, 3], (n) => n * 2));
