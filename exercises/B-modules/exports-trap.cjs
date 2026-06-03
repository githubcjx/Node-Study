// exports-trap.cjs —— 经典陷阱：直接给 exports 整体赋值会“断链”

// ❌ 这样写，导出的是空的！
exports = {
  add: (a, b) => a + b,
};
// 原因：exports 只是指向 module.exports 的一个局部变量。
// 你把 exports 指向了一个新对象，但 require() 返回的永远是 module.exports，
// 而 module.exports 还是那个原始空对象 {} —— 链断了。
