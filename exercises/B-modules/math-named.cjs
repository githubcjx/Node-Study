// math-named.cjs —— 往出口对象上挂多个属性（最常见的 CJS 导出方式）

// module.exports 初始就是一个空对象 {}，我们往上面加属性：
module.exports.add = (a, b) => a + b;
module.exports.subtract = (a, b) => a - b;
module.exports.PI = 3.14159;

// exports 是 module.exports 的“快捷引用”，所以下面这行和上面等价：
exports.double = (n) => n * 2;
