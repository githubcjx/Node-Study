// D.27: 把「事件」桥接成「Promise」—— events.once（连回 C 域 async/await）
import { EventEmitter, once } from 'node:events';

const job = new EventEmitter();

// 模拟:500ms 后任务完成,emit 'done'(带数据)
setTimeout(() => job.emit('done', { result: 42 }), 500);

console.log('await 一个事件中...(不用写 .on 回调)');

// ⭐ once(emitter, '事件名') 返回一个 Promise,事件触发时 resolve
//   resolve 的值是「emit 的参数收集成的数组」→ 解构拿第一个
const [payload] = await once(job, 'done');
console.log('done 事件到了,结果 =', payload.result);

// 💡 还支持 AbortSignal(呼应 C.22):once(job, 'done', { signal }) 可超时/取消
// 💡 events.on(emitter, '事件名') 则返回「异步迭代器」,可 for await...of 连续消费
