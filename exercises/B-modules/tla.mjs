// tla.mjs —— 一个带【顶层 await】(Top-Level Await) 的 ESM 模块
// 顶层 await 让整个模块的加载变成天生异步的
const data = await Promise.resolve('我是异步拿到的数据');

export const result = data;
console.log('tla.mjs 执行完毕');
