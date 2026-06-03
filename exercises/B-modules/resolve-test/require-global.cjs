// 实验：在一个完全没有 node_modules 的目录里，require 一个【只在全局装了】的包
// 全局有 webpack（npm root -g 验证过），但这个目录及其所有父目录都没装 webpack

console.log('当前文件目录:', __dirname);
console.log('尝试 require("webpack")...\n');

try {
  const webpack = require('webpack');
  console.log('✅ 成功够到全局 webpack:', typeof webpack);
} catch (err) {
  console.log('❌ 失败:', err.code);
  console.log('错误信息:', err.message.split('\n')[0]);
}
