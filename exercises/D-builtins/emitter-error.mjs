// D.27: 'error' 事件的「特殊待遇」—— 没人听就崩进程
import { EventEmitter } from 'node:events';

// ① 普通事件:没监听器 → 静默,啥也不发生
const e1 = new EventEmitter();
e1.emit('whatever', 123);
console.log('① 普通事件没监听器 → 静默无事,程序继续 ✅');

// ② 'error' 事件 + 有监听器 → 正常优雅处理,不崩
const e2 = new EventEmitter();
e2.on('error', (err) => console.log('② error 有监听器 → 优雅处理:', err.message));
e2.emit('error', new Error('连接超时'));

// ③ 'error' 事件 + 没监听器 → Node 直接 throw → 崩进程!
const e3 = new EventEmitter();
console.log('③ 即将 emit error(无监听器)→ 看会发生什么...');
e3.emit('error', new Error('数据库连接断开'));
console.log('③-after 这行永远到不了'); // emit 已经 throw,后面不执行
