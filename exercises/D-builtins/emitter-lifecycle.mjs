// D.27: once / off 管理监听器 + ⚠️ 内存泄漏警告
import { EventEmitter } from 'node:events';

const bus = new EventEmitter();

// --- once:只听一次,触发后「自动卸载」---
bus.once('ready', () => console.log('once: 我只会打印这一次'));
bus.emit('ready');
bus.emit('ready'); // 第二次:没反应了
console.log('emit 两次后,ready 监听器数量 =', bus.listenerCount('ready')); // 0

// --- on + off:手动卸载,⚠️必须传「同一个函数引用」---
const onData = (d) => console.log('on data:', d);
bus.on('data', onData);
bus.emit('data', 1);   // 有反应
bus.off('data', onData); // 卸载(传的是同一个 onData 引用)
bus.emit('data', 2);   // 没反应了
console.log('off 之后,data 监听器数量 =', bus.listenerCount('data')); // 0

// ⚠️ 反面:匿名箭头函数没法 off(每次都是「新引用」,对不上)
bus.on('oops', () => {});
bus.off('oops', () => {}); // 这个新箭头 ≠ 上面那个 → 卸载失败!
console.log('企图用新匿名函数 off 后,oops 数量 =', bus.listenerCount('oops')); // 1(没卸掉)

// --- ⚠️ 内存泄漏:同一事件挂超过 10 个监听器 → Node 警告 ---
const leaky = new EventEmitter();
for (let i = 0; i < 11; i++) {
  leaky.on('tick', () => {}); // 不停加,从不卸 —— 典型泄漏
}
console.log('给 tick 挂了 11 个监听器(看上面有没有冒警告)');
