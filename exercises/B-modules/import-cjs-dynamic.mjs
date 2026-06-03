// import-cjs-dynamic.mjs —— 对"动态挂属性"的 CJS 模块做具名导入
import { foo } from './dynamic-cjs.cjs';

console.log('foo() =', foo());
