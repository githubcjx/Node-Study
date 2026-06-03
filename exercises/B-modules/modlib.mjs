// modlib.mjs —— 同时拥有「默认导出」+「具名导出」
export default function greet(name) {  // 默认导出（主出口）
  return `Hello, ${name}!`;
}
export const VERSION = '1.0.0';        // 具名导出
export function map(arr, fn) {          // 具名导出
  return arr.map(fn);
}
