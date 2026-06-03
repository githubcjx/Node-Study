// dynamic-cjs.cjs —— 属性是【运行时动态】挂上去的，静态分析看不出来
const names = ['foo', 'bar'];
names.forEach((n) => {
  module.exports[n] = () => `我是 ${n}`;
});
