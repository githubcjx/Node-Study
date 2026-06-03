# Session Notes — 2026-05-26

## 概览

| 项目 | 内容 |
|---|---|
| **日期** | 2026-05-26（学习第一天） |
| **时长** | ~3-3.5 小时（超过 2h 计划，因为 A.3 事件循环深挖） |
| **形式** | 苏格拉底式问答 + hands-on 实验 |
| **主要主题** | Node.js 运行时本质（A.1）、V8 + libuv 架构（A.2）、事件循环（A.3）、process 对象（A.6 部分） |
| **阶段** | Phase 1: Solid Node.js Foundation |

---

## 学生背景确认（首次记录）

- **前端经验**：6 年 Vue，TypeScript 基础扎实
- **Node 经验**：
  - Vite 配置（基础，照文档能配）
  - Node 脚本（读写文件这类简单任务）
  - Express 写过简单接口
- **目标**：从底层概念开始，按系统路线学习，扎实基础，不偏实战
- **学习节奏**：每天 2 小时
- **Shell 偏好**：bash + PowerShell 都在用（之后教学命令双版本给）
- **Node 版本**：22.15.1（最新 LTS，所有现代特性可用）

---

## 学生提出的问题（按顺序）

1. **"开始学习"**（开场）—— 接受了 Socratic 切入，回答了起点摸底问题
2. **"宏任务/微任务这些说法是不是过时了？"** ⭐
   - 重要 —— 学生主动要求我**验证术语**
   - 这表现出极佳的"verify before believing"心态，是后端工程师的核心素质
3. **bash 报错** —— 我误用 PowerShell 语法 `1..10 |`，学生立即报错；这暴露了我没核对环境
4. **busy-wait 实验结果不符合我的预测** —— 学生如实汇报观察结果，给了我立刻验证并发现错误的机会

---

## 教学过程关键节点

### A.1 — Node.js 是什么？（顺利）

- 用 Socratic 问"Node 和浏览器 JS 的区别"
- 学生答案：核心直觉对（运行环境不同），但用词不严谨（说"脚本/服务"而不是"运行时"）
- 我修正：Node = JavaScript runtime；Chrome 和 Node 共用 V8 引擎
- 又问：为什么浏览器没 `fs`？学生答"浏览器没提供这个 API"
- 我引申：不是"没提供"，而是**沙箱安全模型**故意不提供
- **学生掌握信号**：能立刻接受"前端代码不可信、后端代码可信、后端接收数据不可信"这个三重区分

### A.2 — V8 + libuv 架构（顺利）

- 用图示讲清 JS 层 → C++ binding → V8/libuv → OS 的栈
- 给了 `readFile` 的全流程例子（同步调用 → 翻译 → libuv 线程池 → 回调）
- 强调易错点：**网络 I/O 不走线程池**（OS 有原生非阻塞 API），**只有文件 I/O / DNS / 加密**走线程池

### A.3 — 事件循环（重头戏，出现教学错误）

**第一题（浏览器经典模型）**
```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
```
- 学生预测：1, 4, 3, 2 ✅
- 推理完全正确，使用"宏/微任务"术语
- 这里我应该立刻教 Node 特有相位，但用了"宏任务"术语 —— 学生在下一轮主动质疑了

**学生质疑术语**
- 学生问"宏任务/微任务是不是过时？"
- 我用 WebFetch + WebSearch 验证 WHATWG HTML spec
- 结论：
  - "macrotask" **从未**是规范术语（HTML spec 只用 "task"）
  - "microtask" **是**正式规范术语（HTML & Node docs 都用）
  - 学生大师的说法半对半错；我整理了"准确说法对照表"

**第二题（Node 特有 + nextTick）**
```js
setTimeout / setImmediate / Promise.then / process.nextTick + 同步 console.log
```
- 学生预测：1, 6, 5, 4, 3, 2
- 推理有误（认为 setTimeout/setImmediate 在"同一任务队列"里竞争）
- 我修正：**它们不在同一个队列**，分属 timers 和 check 相位

**Hands-on 实验**
- 学生写 `event-loop.mjs` / `event-loop-io.mjs` / `event-loop-slow.mjs`，跑 10 次
- 实测 setImmediate 一直先于 setTimeout（顶层 + 5ms busy-wait 仍如此）
- 学生实测结果**揭露我教学错误**：`Promise.then` 居然在 `nextTick` 之前 ⚠️

**我教错的地方（已认错并修正）** ⚠️
- 我说："`process.nextTick` 优先级比 Promise microtask 还高"
- **这只在 CommonJS 或 I/O 回调里成立。ESM 顶层不成立。**
- 我用 4 组对照实验（`.mjs` / `.mjs+await` / `.cjs` / `.cjs + 50ms busy-wait`）证实了：
  - **CJS 顶层 / I/O 回调** → nextTick 先于 Promise.then（经典行为）
  - **ESM 顶层 / `await` 之后** → Promise.then 先于 nextTick
- 原因：ESM 模块体本身被包在一个 Promise 里执行（支持 top-level `await`），所以"顶层同步代码"其实身处一个 microtask 链中

---

## 学生展现的能力

| 能力 | 表现 | 评分 |
|---|---|---|
| **推理 / 心智模型** | 浏览器事件循环模型完整且准确 | ⭐⭐⭐⭐⭐ |
| **质疑权威 / 主动 verify** | 主动质疑术语，让我查 spec | ⭐⭐⭐⭐⭐ |
| **观察实验结果** | 如实汇报，不修饰结果 | ⭐⭐⭐⭐⭐ |
| **接受修正** | 听到我说"教错了"后没卡壳，继续配合实验 | ⭐⭐⭐⭐ |
| **代码执行 / 环境** | bash + PowerShell 都熟，环境装配齐 | ⭐⭐⭐⭐ |

**总评**：起点高、心态好。这种主动验证 + 实验的习惯，正是后端工程师最稀缺的素质。

---

## 已掌握（高置信度）

- Node.js 是 JavaScript **运行时**，不是"脚本"或"服务"本身
- V8 引擎被 Chrome 和 Node **共用**
- 浏览器 vs Node 的 API 差异 = **沙箱安全模型** 的产物
- 后端三重信任模型：**部署代码可信 / 接收数据不可信**
- Node = V8（算）+ libuv（等 & 通知）
- libuv 线程池只服务**文件 I/O / DNS / 加密**；**网络 I/O 走 OS 原生非阻塞 API**
- 事件循环 6 个相位的名字 + 顺序（timers / pending / idle-prepare / poll / check / close）
- microtask 是规范术语，macrotask 不是
- `setImmediate` vs `setTimeout(0)`：
  - 顶层非确定
  - I/O 回调内 setImmediate 必然先
  - 想"下次循环执行" → 用 `setImmediate`，不用 `setTimeout(0)`
- `nextTick` 在不同上下文（CJS vs ESM）顺序不同 —— **不要依赖此排序**

## 已掌握（中等置信度，需复习）

- 事件循环每个相位内部具体处理什么类型的回调（细节）
- microtask 在 Node 11+ 是"每个回调后清空"（vs 老版本"每个相位后清空"）

## 未覆盖但近期要补

- A.4 单线程 vs 多线程（基本含义已带过，但 Worker Threads / Cluster 未讲）
- A.5 全局对象（`global`、`Buffer`、`__dirname`、`__filename`）
- A.6 `process` 对象（`argv`、`env`、信号、`exit`）—— **下次首选**
- A.7 nvm / Node 版本管理
- A.8 REPL

---

## Hands-on 实验产物

文件位置：**`C:\project\NODE\exercises\A-runtime\`** ✅（已搬运到位）

- `event-loop.mjs` — ESM 顶层基础测试
- `event-loop-io.mjs` — ESM 在 I/O 回调（`await readFile`）内
- `event-loop-slow.mjs` — ESM + 5ms busy-wait
- `event-loop.cjs` — CommonJS 版本
- `event-loop-slow.cjs` — CJS + 50ms busy-wait（教科书完美输出）

---

## 前端→后端的桥梁（本次会话用过 & 起效）

- ✅ "Chrome 和 Node 共用 V8" —— 让学生理解 JS 引擎和运行时的区分
- ✅ "前端代码不可信 vs 后端代码可信 vs 后端接收的数据不可信" —— 后端安全心智模型
- ✅ 浏览器事件循环 → Node 事件循环（同源不同形态）
- ✅ 餐厅比喻（1 个服务员 + N 个厨师）—— 学生没卡住，说明形象有效
- ⏸️ Vue 装饰器 / 依赖注入 → NestJS（**留给 Part 2 用**）

---

## 我自己的教学失误清单（自我反省）

1. ⚠️ **教 `nextTick` 优先级时没区分 ESM/CJS** —— 用了"经典 CJS 时代"的知识硬讲；应该在教之前就跑一次 `.mjs` 验证
2. ⚠️ **第一次给命令时默认 PowerShell**，没核对学生用的 shell；学生切到 bash 报错才发现
3. ⚠️ **第一次教用了"宏任务"术语**，没提"这是非规范的口语词"；学生主动质疑后才补充

**改进措施**：
- 教任何"具体行为"之前，**先在学生 Node 版本上跑一次 demo**
- 教术语前先确认它是不是规范术语；不是的话标注"口语词"
- 给命令前先确认 shell，或同时给 bash + PowerShell 双版本

---

## 下次开始时

**A 域已全部完成（A.1–A.8）。下次进入 B 模块系统。**

1. **B.9 CommonJS** + **B.10 ESM** —— 系统讲透（学生已在 .mjs/.cjs 实验里反复撞见差异）
2. **B.13 CJS ↔ ESM 互操作** —— 最痛的部分，重点
3. **B.12 package.json 深入** —— 顺带 `npm init` 建第一个正式包
4. 建议：把 A 域散落的实验文件归入一个正式 `package.json` 管理

---

## 本次后半段（A.6 部分）补充记录

### A.6 涵盖的内容（按顺序）
1. **`process.env.NODE_ENV` 的真相** —— 前端框架里那是**构建时替换**，不是运行时
2. **`node:` 前缀 + 显式 import** —— 现代写法，从今天起所有示例用 `import process from 'node:process'`
3. **`process.argv`** —— 数组结构（[0]=node 路径，[1]=脚本路径，[2]+ 用户参数），值**永远字符串**
4. **`node:util.parseArgs`**（Node 18+ 内置）—— 替代 minimist/commander 的现代 CLI 解析
5. **`process.env`** —— 后端配置标准方式，背后是 12-factor app
   - 值永远是字符串（5 个 typeof 字符串引发的真实 bug 实例已讲）
   - `??` 优于 `||`
   - "fail fast" 启动时一次性校验配置
   - `.env` + Node 20+ `--env-file` flag（不用装 dotenv）
   - `.gitignore` 必须包含 `.env`

### 学生掌握信号（A.6 部分）
- ✅ 见过 `process.env.NODE_ENV`，但没意识到那是构建时替换 —— 知识盲点已修补
- ✅ 主动猜出"会有隐式转换"（types 字符串 vs 数字），嗅觉准
- ✅ 接受"环境变量永远是字符串"这个本质事实
- 🟡 12-factor app 是新概念，需要后续在实际项目中加深

### 本次新增的实验文件
- `exercises/A-runtime/process-argv.mjs` — argv 基础观察
- `exercises/A-runtime/process-argv-parsed.mjs` — util.parseArgs 演示
- `exercises/A-runtime/process-env.mjs` — env + 默认值兜底模式
- `exercises/A-runtime/.env` — 测试用 .env 文件
- `exercises/A-runtime/.env.example` — 模板（可 commit）

### 配置类文件
- `C:\project\NODE\.gitignore` —— 包含 `.env` 等敏感文件忽略规则

### Tutor 失误补充（本次后半段）
- ⚠️ **让学生"新建文件"时没实际帮他建好** —— 学生跑命令时报 `Cannot find module`。
  **改进**：以后说"新建文件 X，内容如下…"时，**默认我用 Write 帮忙建好**，除非明确要让学生练打字
- ⚠️ **一次问太多问题** —— 学生明确反馈"一次能不能只问我一个问题"。
  **改进**：✅ 已调整为一次一个问题。**这是重要的教学偏好，已记入 tracker。**

---

## 本次第三段补充记录（A.6 完结 + A.5 + A.7 + A.8）

### A.6 完结部分
- **退出码**：0=成功 / 非 0=失败；Node 自动返回；实验亲见 `node -e "throw..."` → 退出码 1
- **`process.exit()` 的坑**：hands-on 证明它切断 pending `setTimeout`（数据丢失）→ 改用 `process.exitCode`
- **信号**：SIGINT/SIGTERM 可拦截（"通知"），SIGKILL 不可拦截（"砍死"）；学生原以为 Ctrl+C 是砍死，实验拦截后推翻
- **生产优雅关闭**：SIGTERM → 清理 → exit，宽限期内完成
- **事件循环陷阱**：优雅关闭后是否退出取决于句柄是否真关掉（回扣 signal-demo 里的 setInterval）

### A.5 全局对象
- `global` / `globalThis` / `window` 三者关系
- **相对路径 = CWD 不是脚本位置**：用两次不同目录运行实验亲证（学生原猜 A=脚本位置，被推翻）
- `__dirname`/`__filename`（CJS）vs `import.meta.dirname/filename`（ESM）—— 回扣第一天 event-loop-io.mjs 里用过的 import.meta.filename
- Buffer 初步：字节序列、字节≠字符（UTF-8 中文 3 字节）

### A.7 nvm
- 学生本就用 nvm-windows（从第一天 argv[0] 的 `C:\nvm4w\` 发现）
- LTS（22）vs Current；nvm-windows ≠ Unix nvm
- 学生现状：22.15.1 + 16.18.1（EOL，建议清理）

### A.8 REPL
- 终端 `node` 进入；等同浏览器 Console
- 声明语句返回 undefined（表达式 vs 语句）—— 学生观察到并理解
- `_` / `.help` / `.load` / Tab / 顶层 await

### 学生能力再确认
- 几乎每个"先猜后验"的实验，学生的错误猜测都被实验干净推翻，且能立刻接受 + 总结正确规律
- 这种"实验驱动纠错"的循环跑得非常顺，是理想的学习状态

### 本段新增实验文件（均在 exercises/A-runtime/）
- `exit-danger.mjs` / `exit-safe.mjs` / `signal-demo.mjs`
- `path-demo/read-test.mjs` / `path-demo/read-test-fixed.mjs` / `path-demo/data.txt`
- `buffer-demo.mjs`
