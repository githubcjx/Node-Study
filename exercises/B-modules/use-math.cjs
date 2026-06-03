// use-math.cjs —— 消费上面两个模块，观察区别

const math = require('./math-named.cjs');
console.log('① 挂属性方式 ->', math);
console.log('   add(2,3) =', math.add(2, 3), '| double(5) =', math.double(5));

const trap = require('./exports-trap.cjs');
console.log('② 陷阱方式   ->', trap, '  ← 空对象！add 不见了');
