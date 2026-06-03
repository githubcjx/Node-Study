// import-cjs-named.mjs —— 从 ESM 里【具名导入】一个 CJS 模块的属性
// 按"静态 vs 运行时矛盾"的直觉，这应该报错。真的会吗？
import { add, PI } from './math-named.cjs';

console.log('居然成功了？add(2,3) =', add(2, 3), '| PI =', PI);
