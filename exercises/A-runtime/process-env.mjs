import process from 'node:process';

// 经典后端配置读取模式：环境变量 + 默认值兜底
const config = {
  port:    process.env.PORT ?? 3000,           // 端口：默认 3000
  dbHost:  process.env.DB_HOST ?? 'localhost', // DB 地址：默认本地
  apiKey:  process.env.API_KEY,                 // API key：故意不设默认，看会是什么
  nodeEnv: process.env.NODE_ENV ?? 'development',
};

console.log('当前配置：');
console.log(config);

console.log('\n类型检查：');
console.log('typeof port:', typeof config.port);
console.log('typeof apiKey:', typeof config.apiKey);
