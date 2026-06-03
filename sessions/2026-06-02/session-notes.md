# Session Notes — 2026-06-02

## Session Overview
- **日期**：2026-06-02
- **时长**：约 2h（估算）
- **形式**：Socratic 引导 + 全程 hands-on 实测
- **主题**：进入 **C 域 异步编程**，覆盖 C.16（回调/error-first）、C.17（Promise）、C.18（串行 vs 并行）核心

---

## 学生问的问题 / 回答（verbatim 尽量保留）

1. 「继续学习」→ 从 C 域开篇
2. tutor 问"怎么理解回调函数" → 学生答：**"因为在执行回调函数前，会把这个函数放在某个队列中，等待调度执行，并不会马上执行"**
   - 评估：抓住了"异步延迟"，但把"回调"和"异步"粘在一起了 → tutor 拆成两层（控制反转 vs 异步）
3. map/setTimeout 同步异步判断 → 学生：**"map是同步回调，setTimeout是异步回调。结束会在第二步打印"** ✅ 全对
4. "怎么把成功/失败传给回调" → 学生：**"把成功或者失败的参数当做参数传入回调"** ✅ 方向对，tutor 精确化为 error-first
5. error-first demo 预测同步行位置 → 学生：**"跑在前面，因为这句代码不是异步任务"** ✅
6. 回调串联会变什么形状 → 学生：**"回调地狱，代码中间部分会不断突出"** ✅（前端已知此概念）
7. try/catch 能否抓异步回调错 → 学生：**"实验A能抓到报错，实验B抓不到，因为是报错的地方是回调函数，报错时，try已经执行完了"** ✅ 精准
8. Promise 链中第 2 步失败错误流向 → 学生：**"不会执行，错误会到catch"** ✅
9. fs.promises demo 预测 → 学生：**"不会打印，可以抓到错误"** ✅
10. 串行 vs 并行耗时 → 学生：**"写法1耗时2秒，写法2耗时1秒...写法1是await一个一个执行，会阻塞，写法2使用all方法，同时执行"** ✅ 概念全对（"阻塞"用词被纠正）
11. 不用 Promise.all 的两行 await 是几秒 → 学生：**"也是1秒，因为也是并行，一起执行完"** ✅ 抓住金句

---

## 概念讲解 & 教学手法

- **回调两层拆解**：控制反转（forEach 也是回调，同步）vs 异步回调 → 治"回调=异步"的混淆
- **error-first 约定**：`(err, data)`，err 在前；成功 err=null，失败 data=undefined；`err.code`（ENOENT）做分支
- **回调地狱的真正痛点**：不是"丑"，而是 **try/catch 抓不到异步回调错** → 漏一个 if(err) 就崩进程（实验 B 实测进程崩溃）
- **Promise 治两病**：错误自动短路传到单个 .catch；async/await 让 try/catch 重新生效
- **fs 三套 API**：回调 / Sync 阻塞 / fs/promises（现代首选）
- **串行 vs 并行金句**：⭐ **创建 Promise 启动任务，await 只负责等结果**；伪并行陷阱
- **await ≠ 阻塞**：挂起当前函数交还事件循环 vs Sync 真冻结（后端关键区分）

---

## 🐞 本次最大事件：发现环境真凶（活教材）

- fs-promises.mjs 首跑报 `ERR_INVALID_ARG_TYPE`，成功路径不打印
- tutor 不靠猜，跑 `node -v` → **node 默认竟是 EOL 的 v16.18.1**（不是 tracker 以为的 22.15.1）
- nvm list 显示 `* 16.18.1 (Currently using)` —— **学生整个环境默认就是 16**
- 根因：`import.meta.filename` 是 Node 20.11+ 才有，v16 返回 undefined → readFile(undefined) 报参数类型错
- 处理：`nvm use 22.15.1` 切换后重跑全部正确
- **三重教学价值**：
  1. 印证 CLAUDE.md "先跑代码再下结论"
  2. 报错信息不指向真凶 → 真实后端调试缩影（先确认环境再改代码）
  3. 活活印证 tracker 那条待办"v16 EOL 该卸"——它在偷偷劫持 node 命令

---

## 代码产物（exercises/C-async/）

| 文件 | 域 | 内容 |
|---|---|---|
| `error-first.cjs` | C.16 | error-first 回调成功/失败两路 + 同步先于回调 |
| `trycatch-fail.cjs` | C.16/C.21 | try/catch 抓同步错 ✅ 抓异步回调错 ❌（进程崩溃实证） |
| `fs-promises.mjs` | C.17 | fs/promises 的 .then 链 + async/await + try/catch 抓异步错（揭露 node v16 真凶） |
| `sequential-vs-parallel.mjs` | C.18 | 串行 2s / Promise.all 1s / 伪并行 2s 实测计时 |

---

## 知识缺口 / 掌握评估

**已掌握（High）**：
- C.16 error-first 全套 + 回调地狱 + try/catch 失效根因
- C.17 Promise 错误传播 + async/await 治病 + fs 三套 API
- C.18 串行 vs 并行 + "创建即启动"金句

**待加强 / 下次**：
- "阻塞 vs 顺序化"用词需巩固（学生说"阻塞"，已纠正为"顺序化/挂起"）
- C.18 另一半"忘写 await"陷阱（unhandled rejection）尚未正式覆盖
- C.19 Promise.all vs allSettled/race/any 对比（all 一个失败全失败的陷阱）

---

## 表现评估

- ⭐ **11 个预测/回答全对**（仅"阻塞"一处用词被精确化），状态极佳
- verify 习惯继续发挥（环境真凶的排查学生全程在看推理）
- 前端 Promise 底子让 C.17 几乎降维；C.18 金句一点就透
- 后端工程师思维持续萌芽（接受"报错不指向真凶"的调试观）

---

## 待办

- ⚠️ **学生需正式卸载 EOL node**：`nvm uninstall 16.18.1`（本次已临时 `nvm use 22.15.1`，但建议彻底清理）
- 下次开场可顺带回测"创建 Promise 即启动"金句 + 补"忘 await"陷阱
