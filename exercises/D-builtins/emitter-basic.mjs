// D.27: EventEmitter 基础 + ⭐ emit 是「同步」的
import { EventEmitter } from 'node:events';

const bus = new EventEmitter();

// 订阅方:.on(事件名, 监听器) —— 等于前端 addEventListener
// 同一个事件可挂多个监听器,按「注册顺序」依次执行
bus.on('order.created', (order) => {
  console.log('  [发邮件] 给用户发确认邮件,订单:', order.id);
});
bus.on('order.created', (order) => {
  console.log('  [加积分] 用户积分 +', order.amount);
});

// 触发方:.emit(事件名, 数据...) —— 等于 Vue $emit,数据原样传给每个监听器
console.log('1. emit 之前');
bus.emit('order.created', { id: 'A1001', amount: 99 });
console.log('2. emit 之后');

// ⭐ 看输出顺序:两个监听器都在 "1" 和 "2" 之间打印
//    → 说明 emit 当场、同步、按顺序把监听器全跑完才返回
//    → 不是 setTimeout 那种「丢进队列等下次循环」!
