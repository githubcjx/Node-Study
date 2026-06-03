// use-math.mjs —— 消费 math.mjs

// 具名导入：花括号里的名字【必须】和导出的名字对上
import { add, PI } from './math.mjs';

// 命名空间导入：把所有具名导出打包进一个对象
import * as math from './math.mjs';

console.log('① 具名导入 -> add(2,3) =', add(2, 3), '| PI =', PI);
console.log('② 命名空间 -> math =', math);
