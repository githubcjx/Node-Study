# Node.js / NestJS Study Tracker

> **THIS IS THE SINGLE SOURCE OF TRUTH** for the student's learning progress.
> Updated after every session. See `/sessions/YYYY-MM-DD/session-notes.md` for daily detail.

**Last Updated**: 2026-06-04
**Current Phase**: Phase 1 — Solid Node.js Foundation
**Sessions Completed**: 6（05-26 完成 A 域；05-29 完成 B.9/B.10/B.12/B.13；06-01 完成 B.11/B.14/B.15，**B 域全清**；06-02 完成 C.16/C.17/C.18 核心；06-03 补完 C.18 忘 await + C.19/C.20/C.21/C.22 **🎉 C 域全清** + D.23 fs；06-04 完成 **D.24 path** + **D.27 events** + **D.26 crypto**（⭐哈希vs加密/salt+慢哈希scrypt/安全随机），D 域 4/6）

---

## 🚀 Quick Stats

| 指标 | 状态 |
|---|---|
| **整体进度** | ~23% （A 8/8 + B 7/7 + C 7/7 + D 4/6 / 113 主题点） |
| **Node 版本** | ⚠️ 06-02 发现默认 active 停在 **v16.18.1**（学生有项目依赖、**保留**），已 `nvm use 22.15.1` 切回；开终端先 `node -v` 确认 |
| **Hands-on 习惯** | ✅ 学生主动跑代码验证，能从输出反推规则 |
| **主动 verify 习惯** | ✅ 极强（已 1 次主动让 tutor 查规范，1 次实验揭露 tutor 教学错误） |
| **学习方式** | 🔵 **碎片化、有空就学、时间不固定**（2026-06-03 起取消"每天 2h"固定节奏，不再记录学习时长）；按系统路线走，扎实基础优先 |
| **⭐ 教学偏好** | ①**一次只问一个问题**（2026-05-26）②**多用 HTML 可视化讲解**复杂/反直觉概念（2026-06-04 学生反馈：纯文字枯燥、阅读低效；有方向/流程/结构的点用图示或交互页更清晰，存 `/visuals/`） |

---

## 📚 Domain Progress Summary

### Phase 1 (Solid Node.js Foundation) — IN PROGRESS

| 域 | 主题 | 进度 | 状态 |
|---|---|:---:|---|
| **A** | Node.js Runtime Basics | 8/8 | ✅ **Complete** |
| **B** | Modules System | 7/7 | ✅ **Complete** |
| **C** | Asynchronous Programming | 7/7 | ✅ **Complete**（C.16-22 全清，含 AbortController） |
| **D** | Core Built-in Modules | 4/6 | 🔄 **进行中**（D.23 fs ✅ / D.24 path ✅ / D.26 crypto ✅ / D.27 events ✅；剩 D.25/D.28） |
| **F** | HTTP and Networking | 0/6 | ⏳ Not Started |
| **H** | Error Handling & Debugging | 0/5 | ⏳ Not Started |

### Phase 2 (Deeper Node.js)

| 域 | 主题 | 进度 |
|---|---|:---:|
| **E** | Streams and Buffers | 0/5 |
| **G** | File System & Processes | 0/5 |
| **I** | Testing in Node.js | 0/5 |

### Phase 3 (NestJS Core)

| 域 | 主题 | 进度 |
|---|---|:---:|
| **J** | NestJS Foundations | 0/6 |
| **K** | Core Building Blocks | 0/5 |
| **L** | Routing & Request Handling | 0/5 |
| **M** | Data Validation | 0/5 |
| **N** | Pipes, Guards, Interceptors, Filters | 0/6 |
| **O** | Middleware | 0/3 |
| **P** | Configuration | 0/4 |

### Phase 4 (Production NestJS)

| 域 | 主题 | 进度 |
|---|---|:---:|
| **Q** | Authentication & Authorization | 0/5 |
| **S** | API Design & Documentation | 0/4 |
| **T** | Testing NestJS Applications | 0/4 |
| **U** | Production Readiness | 0/6 |

### Phase 5 (Mastery, ongoing)

| 域 | 主题 | 进度 |
|---|---|:---:|
| **R** | Advanced NestJS | 0/6 |

---

## ✅ Topics Mastered

### A. Node.js Runtime Basics

#### A.1 — Node.js vs Browser JavaScript ✅
- **日期**：2026-05-26
- **置信度**：High
- **掌握要点**：
  - Node.js 是 JavaScript **运行时**（不是脚本/服务本身）
  - Chrome 和 Node **共用 V8 引擎**
  - 浏览器/Node 的 API 差异源于不同运行时 + **沙箱安全模型**
  - 后端三重信任模型：部署代码可信 / 接收数据不可信

#### A.2 — V8 + libuv Architecture ✅
- **日期**：2026-05-26
- **置信度**：High
- **掌握要点**：
  - V8 负责"算"（执行 JS），libuv 负责"等 & 通知"
  - `fs.readFile(cb)` 全流程：JS → bindings → libuv → 线程池 → 回调入队 → 事件循环
  - **网络 I/O 不走线程池**（用 OS 原生 epoll/kqueue/IOCP）
  - **文件 I/O / DNS / 加密**走线程池
  - 餐厅比喻（1 个服务员 + N 个厨师 + N 个外卖员）

#### A.3 — Event Loop ✅ (with caveats)
- **日期**：2026-05-26
- **置信度**：Medium-High（细节多，需复习）
- **掌握要点**：
  - 6 个相位顺序：timers → pending → idle/prepare → poll → check → close
  - 每相位有自己的 callback 队列（**不是单一"任务队列"**）
  - microtask 是规范术语；**macrotask 不是规范术语**（用 "task" 或 "phase callback"）
  - microtask 在 Node 11+ 是"每个回调后清空"
  - **`setImmediate` vs `setTimeout(0)`**：
    - 顶层非确定
    - I/O 回调内 setImmediate **必然**先（规范保证）
    - 想"下次循环执行" → 用 `setImmediate`
  - **`nextTick` vs `Promise.then`**：
    - **CJS 顶层 / I/O 回调** → nextTick 先
    - **ESM 顶层 / `await` 之后** → Promise.then 先（因为 ESM 模块体被包在 Promise 里）
    - **教训：不要依赖此排序，混用是 bug 源**
  - 来源：[Node.js Event Loop Docs](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)

#### A.6 — `process` 对象 ✅
- **日期**：2026-05-26
- **置信度**：High（argv / env / exit / signals 全覆盖）
- **已掌握要点**：
  - `process` 是 Node 全局对象（也可显式 `import process from 'node:process'`，**现代推荐**）
  - **`node:` 前缀**（`node:fs`、`node:path` 等）= 内置模块，避免和 npm 包重名
  - **`process.argv`** 结构：`[0]=node.exe 路径，[1]=脚本路径，[2]+ 用户参数`
  - argv 里**全是字符串**，数字/布尔需手动转
  - **`node:util.parseArgs`**（Node 18+ 内置）= CLI 解析现代方式，不用装 minimist/commander
  - **前端 `process.env.NODE_ENV` 的真相** = Vite/webpack 构建时**字符串替换**，不是运行时
  - **`process.env`**：
    - 值**永远是字符串**（数字/布尔/JSON 必须手动转换）
    - 不存在返回 `undefined`（不抛错）
    - 用 `??` 不用 `||`（避免 `'0' / '' / 'false'` 这些字符串陷阱）
    - "fail fast" —— 启动时一次性校验所有配置，缺一个就崩
  - **`.env` 文件 + Node 20+ `--env-file`** = 不用装 dotenv
  - **`.gitignore` 必须包含 `.env`** —— GitHub 上密钥泄漏是头号灾难
  - **12-factor app 第 3 条 "Config in environment"** —— 现代后端配置规范
- **来源**：
  - [Node.js process docs](https://nodejs.org/api/process.html)
  - [util.parseArgs](https://nodejs.org/api/util.html#utilparseargsconfig)
  - [12-factor app](https://12factor.net/config)
- **`process.exit()` + 退出码**：
  - 退出码：`0`=成功，非 0=失败（全宇宙统一）；Node 自动返回 0/1
  - ⚠️ `process.exit()` = 立刻拔电源，切断 pending 异步 → 数据丢失风险
  - ✅ `process.exitCode = code` = 记下码，等事件循环跑完再优雅退出
- **信号处理**：
  - `SIGINT`（Ctrl+C）/ `SIGTERM`（kill、docker stop、K8s）= 可拦截的"通知"
  - `SIGKILL`（kill -9）= 不可拦截的强制击杀
  - 生产优雅关闭：监听 SIGTERM → 停收新请求 → 处理完手头 → 关连接 → exit，须在宽限期内（Docker 10s / K8s 30s）完成，否则被 SIGKILL
  - 陷阱：优雅关闭后进程是否退出，取决于是否真正关掉所有撑着事件循环的句柄（server / 连接 / interval）
  - ⚠️ Windows 无真正 POSIX 信号（SIGINT 可用，SIGTERM 支持有限），但生产 Linux 容器完整

#### A.5 — 全局对象 ✅
- **日期**：2026-05-26
- **置信度**：High
- **掌握要点**：
  - `global`（Node）/ `window`（浏览器）/ `globalThis`（ES2020 跨平台标准）三者关系
  - **相对路径 = 相对 CWD（`process.cwd()`，运行命令的目录），不是脚本位置** ← 实验验证，新手头号 bug
  - `__dirname` / `__filename` = CJS 专有；**ESM 里不存在**
  - ESM 等价物：`import.meta.dirname` / `import.meta.filename`（Node 20.11+）/ `import.meta.url`（老方法）
  - 铁律：读写脚本绑定的文件，永远用 `import.meta.dirname` 拼绝对路径
  - `Buffer` 初步：字节序列、Uint8Array 子类、读文件不给编码就拿到它
  - **字节数 ≠ 字符数**（UTF-8 一个中文 3 字节）→ 影响 DB 字段长度、Content-Length

#### A.7 — nvm 版本管理 ✅
- **日期**：2026-05-26
- **置信度**：High（学生本就在用 nvm-windows）
- **掌握要点**：
  - 不同项目需要不同 Node 版本 → nvm 让多版本共存 + 切换
  - **nvm-windows（nvm4w）≠ Mac/Linux 的 nvm**，命令有差异，`.nvmrc` 自动切换仅 Unix 版支持
  - **LTS（偶数版 18/20/22，~30 月维护）= 生产 + 学习首选**；Current = 尝鲜
  - `.nvmrc` 文件约定项目 Node 版本
  - 学生现状：用 22.15.1（LTS），另装了 16.18.1（已 EOL，建议清理）

#### A.8 — REPL ✅
- **日期**：2026-05-26
- **置信度**：High
- **掌握要点**：
  - REPL = Read-Eval-Print Loop，等同浏览器 Console，终端敲 `node` 进入
  - 打印的是**表达式返回值**；声明语句（`const x=1`）无返回值 → 显示 `undefined`（JS 表达式 vs 语句的本质，浏览器同理）
  - 实用：`_`（上个结果）、`.help`、`.load`、Tab 补全、顶层 await
  - `node -e "..."` = REPL 的一次性版本

### B. Modules System

#### B.9 — CommonJS 导出/导入 ✅
- **日期**：2026-05-29
- **置信度**：High
- **掌握要点**：
  - CJS 是 Node 2009 年自创方案（不是语言规范），`require` 本质是**运行时普通函数**
  - **`require` 能放进 `if`/函数里**（条件加载合法）—— 与 ESM 静态 import 对立
  - `module.exports = x` = 整体替换出口（CJS 版 "default"）；`exports.x = ` = 往出口对象挂属性
  - **`exports = {}` 断链陷阱**：exports 只是指向 module.exports 的局部变量（便利贴比喻），整体赋值会断链 → require 返回原空对象。实验 `exports-trap.cjs` 验证为 `{}`
  - CJS 在语言层面**没有"默认/具名"区分**，只有一个普通对象
- **来源**：[Node.js Modules: CommonJS](https://nodejs.org/api/modules.html)

#### B.10 — ES Modules 导出/导入 ✅
- **日期**：2026-05-29
- **置信度**：High（前端 Vue 老本行，降维打击）
- **掌握要点**：
  - `import` 是**编译期静态声明**：跑任何代码前先解析；必须模块顶层；放 `if` 里 → SyntaxError（实验证明连第一行 console.log 都不打印，错误发生在 `compileSourceTextModule`）
  - **静态 = 可分析 = tree-shaking / 错误提前 / 编辑器精准跳转**（ESM 用"不灵活"换来的回报）
  - **具名导入**名字须对上（静态契约，错了链接阶段报错）；**默认导入**名字随意（无花括号）
  - 一行混合导入：`import def, { named } from 'm'`；命名空间 `import * as ns from 'm'`
  - ESM 命名空间对象是 `[Module: null prototype]`（只读 Module 对象，非普通对象）
  - 一个模块可同时有 default + 具名导出
- **来源**：[Node.js ECMAScript Modules](https://nodejs.org/api/esm.html) / [MDN import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import)

#### B.13 — CJS ↔ ESM 互操作 ✅
- **日期**：2026-05-29
- **置信度**：Medium-High（两方向 + 逃生通道全覆盖；cjs-module-lexer/版本边界是新信息，建议复习）
- **掌握要点**：
  - **方向① ESM `import` CJS**：默认导入 = 整个 `module.exports`；具名导入靠 Node 内置 **`cjs-module-lexer`** 静态扫描源码"猜"导出名 → 静态挂属性（`exports.add=`）成功，**动态挂属性（`forEach` 里 `exports[n]=`）失败**（`Named export not found`）。实验 `import-cjs-named.mjs` ✅ vs `import-cjs-dynamic.mjs` ❌ 验证。**铁律：默认导入整包再解构最稳。**
  - **方向② CJS `require` ESM**：**Node 22.12+/20.19+ 默认支持**普通 ESM（老版本报 `ERR_REQUIRE_ESM`）；但**带顶层 await 的 ESM 永远不行** → `ERR_REQUIRE_ASYNC_MODULE`（同步 require 等不了异步，物理性无解）。实验 `require-mjs.cjs` ✅ vs `require-tla.cjs` ❌。
  - **逃生通道：动态 `import()`** —— 返回 Promise、异步、CJS/ESM 通用、可放任意位置；是 CJS 加载 TLA-ESM 的官方唯一正解；**default 在 `.default` 上**。实验 `require-tla-fixed.cjs` 验证。
  - ⭐ 活教材：`require(ESM)` 三年前后答案相反 → 印证 CLAUDE.md "版本会变，必须实测验证"。
- **来源**：[Node.js require(ESM)](https://nodejs.org/api/modules.html#loading-ecmascript-modules-using-require)

#### B.12 — package.json 深入（建了第一个正式 package）✅
- **日期**：2026-05-29
- **置信度**：Medium-High（基础字段早就会；本次补齐后端/库开发的关键字段）
- **产物**：`exercises/B-modules/first-pkg/`（学生第一个正式 package，`npm init -y` 建）
- **掌握要点**：
  - **`type`**：`.js` 当 ESM/CJS 的总开关。无 `type` 或 `commonjs` → 默认 CJS；`module` → ESM。**`.mjs`/`.cjs` 后缀优先级高于 `type`**。新项目第一件事写 `"type": "module"`。
  - ⭐ 活教材：Node 22.15.1 对"无 type 的 .js 含 ESM 语法"会**自动探测重解析为 ESM** + 警告 `MODULE_TYPELESS_PACKAGE_JSON`（老 Node 直接 SyntaxError）—— 又一个"版本会变"实例。
  - **`main`**：包被**别人按名/按目录导入**时的入口（给消费者看的，不是给"跑脚本的人"）。实验 `use-first-pkg.cjs` 用 `require('./first-pkg')` 验证走 main + require(ESM)。
  - **`exports`**：现代版 main，两大超能力 —— ①**封装**（白名单，没列的文件 `ERR_PACKAGE_PATH_NOT_EXPORTED`，用包自引用实验验证）②**条件导出**（`import`/`require`/`types` 分发，是 B.13 双模块难题的工程解法）。
  - **`engines`**：声明 Node 版本要求（`"node": ">=20"`），装包时 npm 校验/警告。
- **来源**：[Node.js Packages（package.json 字段）](https://nodejs.org/api/packages.html)

#### B.11 — 模块解析算法 ✅
- **日期**：2026-06-01
- **置信度**：High
- **掌握要点**：
  - **三类 specifier**：①裸名（`'lodash'`、`'node:fs'`）→ 内置模块 / **逐级上爬 node_modules**；②相对（`'./x'`）→ 相对当前文件；③绝对 → 直接用
  - **"逐级上爬 node_modules" 是解析灵魂**（解释 monorepo 依赖穿透 + 幽灵依赖能被找到）
  - ⚠️ **裸名解析不含全局 node_modules**：`require('全局包')` 在没本地装的项目里 → `MODULE_NOT_FOUND`。实验 `require-global.cjs`（全局 webpack）验证。
  - **PATH（找命令/bin 软链）≠ Node 模块解析（爬 node_modules）**：`tsc`/`claude-code` 能跑靠 PATH，与 require 两码事。`NODE_PATH` 老机制已废弃。
  - **铁律**：业务依赖必须装进本地 `node_modules` + 写进 package.json；全局只留 CLI 工具。
  - **CJS 自动补后缀名单 = `.js / .json / .node`（顺序固定）**，⚠️ **`.cjs`/`.mjs` 不自动补**（反直觉，实验 `probe.cjs` + `require.extensions` 验证）。CJS 还会自动找目录 `index.js`。
  - **ESM 严格**：后缀**必写全**、**不找 index**。`import './utils'`（无后缀）→ `ERR_MODULE_NOT_FOUND`（含 "Did you mean ./utils.js?" 提示）。实验 `esm-noext.mjs` vs `esm-withext.mjs`。
  - **ESM 为何严格**：合规浏览器语义（import = HTTP 请求，不能挨个猜后缀）+ 解析更快。**写 ESM 永远补全后缀**。
- **来源**：[Node.js Modules: CommonJS](https://nodejs.org/api/modules.html) / [Node.js ESM Resolution](https://nodejs.org/api/esm.html#resolution-algorithm)

#### B.14 — npm / pnpm / yarn 对比 ✅
- **日期**：2026-06-01
- **置信度**：High（学生本就用 pnpm）
- **掌握要点**：
  - **pnpm 两板斧**：①**全局内容寻址 store + 硬链接**（包只存一份，项目里硬链接 → 省空间/装得快，按**文件 hash** 去重）②**符号链接严格结构 → 杜绝幽灵依赖**
  - **幽灵依赖 phantom dependency**：npm/yarn **拍平(hoist)** 把间接依赖摊到顶层 `node_modules` → B.11 的"逐级爬"能爬到 → **能 require 没声明的包**；某天间接依赖变更就突然 `MODULE_NOT_FOUND`（生产事故经典款）
  - **pnpm 多版本结构**（学生主动追问）：`node_modules/.pnpm/<名>@<版本>/` 平铺，**一版本一坑**，符号链接按需各取。实验 `pnpm-demo/` 装 express，活例子 `content-type@1.0.5` + `2.0.0` 共存，顶层只暴露直接声明的 `express`。
  - 选型：**pnpm 首选**（学生已用 = 选对）；一仓库一种包管理器 + 提交对应 lock。
- **来源**：[pnpm motivation/docs](https://pnpm.io/motivation)

#### B.15 — 语义化版本 + lock 文件 ✅
- **日期**：2026-06-01
- **置信度**：High（前端经验重叠 + 主动追问）
- **掌握要点**：
  - **semver = `MAJOR.MINOR.PATCH`**：主（破坏性变更）/ 次（新功能向后兼容）/ 修订（修 bug）
  - **`^4.18.2`** = `>=4.18.2 <5.0.0`（锁 MAJOR，收 minor+patch）；**`~4.17.21`** = `>=4.17.21 <4.18.0`（锁 MAJOR.MINOR，只收 patch）；**裸版本号** = 精确锁定
  - 💣 **0.x 坑**：`^0.2.3` 只允许 `<0.3.0`（0.x 视为不稳定，minor 当 major 看）
  - **lock 文件**（`package-lock.json`/`pnpm-lock.yaml`）：记录**整棵依赖树精确版本 + 完整性 hash** → 复现一致，终结"在我机器上是好的"
  - **package.json 说范围，lock 说精确答案** —— 分工
  - **git 归属**：✅ 提交 package.json + lock；❌ **绝不提交 node_modules**（写进 .gitignore）。记法："提交配方，不提交成品"
  - **CI/生产用 `npm ci` / `pnpm install --frozen-lockfile`**（严格按 lock，对不上报错），别用 `npm install`（可能悄改 lock）
  - **应用 vs 库**：应用必交 lock；库也交但**对下游消费者无效**（消费者用自己项目的解析，忽略库内 lock）
- **来源**：[npm semver](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#dependencies) / [npm ci](https://docs.npmjs.com/cli/v10/commands/npm-ci)

#### ⭐ 核心心智模型：静态 vs 动态（本域主线）
- `require` = 运行时动作；`import` = 编译期声明。这一条解释了 tree-shaking、位置限制、能否条件加载、互操作痛点等一系列现象。

### C. Asynchronous Programming

#### C.16 — 回调 + error-first 模式 ✅
- **日期**：2026-06-02
- **置信度**：High
- **掌握要点**：
  - **回调两层**：①控制反转（把函数交别人调，`forEach` 也是回调 = **同步回调**）②异步回调（额外加"被推迟、事件循环调度"）。**所有异步用回调，但不是所有回调都异步**。
  - **error-first 约定**（Node 全宇宙统一）：回调签名 `(err, data)`，err 永远第一位；成功 `err=null`、失败 `err`=Error 对象 + `data=undefined`。
  - **`err.code`**（如 `ENOENT`=Error NO ENTry）= 机器可读错误码，**用它做分支判断，别解析 message 字符串**。
  - **回调地狱**：串联依赖 → 金字塔横向缩进。但"丑"只是表面。
  - 💀 **真正死穴：try/catch 抓不到异步回调里的错**（实验 B 实测：回调内 `throw` → 逃出 try/catch → uncaughtException → **整个进程崩溃**）。因为回调被执行时，同步的 try 块早跑完了，"守卫"已离岗。→ 每层被迫手写 `if(err) return`，漏一个就崩。
- **来源**：[Node.js fs callback API](https://nodejs.org/api/fs.html)

#### C.17 — Promise（Node 特定模式）✅
- **日期**：2026-06-02
- **置信度**：High（前端 Promise 老本行 + Node 部分补齐）
- **掌握要点**：
  - **错误传播**：链中某步 reject → 自动**短路跳过**后续 `.then` → 淌到末尾**一个** `.catch`。治好回调"满地 if(err)"。
  - **async/await**：让异步代码长得像同步；**`try/catch` 重新能抓异步错**（直接治好 C.16 那个死穴，实测对比验证）。
  - **`fs` 三套 API 并存**：①`fs.readFile(cb)` 回调版 ②`fs.readFileSync()` **同步阻塞**（启动读配置可以，**请求处理中禁用**）③`fs.promises` / `node:fs/promises` **返回 Promise = 现代首选**。
  - import 路径：`import { readFile } from 'node:fs/promises'`。
  - ⭐ **真实调试观**：报错信息（`ERR_INVALID_ARG_TYPE`）常**不指向真凶**（实为环境跑了 node v16，`import.meta.filename` 返回 undefined）。**先确认环境再改代码**。
- **来源**：[Node.js fs/promises](https://nodejs.org/api/fs.html#promises-api)

#### C.18 — async/await 陷阱（串行 vs 并行）✅
- **日期**：2026-06-02
- **置信度**：High（核心已实测掌握；"忘 await"陷阱下次补）
- **掌握要点**：
  - ⭐⭐ **金句：创建 Promise 启动任务，`await` 只负责等结果**（不是 await 启动的）。
  - **串行**（任务有依赖）：`const a = await x(); const b = await y();` → 耗时相加（实测 2014ms）。
  - **并行**（任务无依赖）：`Promise.all([x(), y()])` → 两个 task 进 all 前**已同时发车** → 取最慢（实测 1015ms）。**或**不用 all：先 `const pA=x(); const pB=y();` 各自发车，再 `await pA; await pB`（实测 1013ms，同样并行）。
  - 💀 **伪并行陷阱**：`const a=await x(); const b=await y();` 误以为并行，实为串行（y 等 x 完才被创建）→ 接口慢一倍（实测 2014ms）。
  - ⭐ **`await` ≠ 阻塞**：`await` 只**挂起当前 async 函数、交还事件循环**（这 2 秒事件循环仍可服务其他请求）；`Sync` 才是**真冻结**整个事件循环。后端必须分清。
  - 实战价值：一接口里无依赖的多次查询用 `Promise.all` 一把梭，300ms → 100ms。
- **来源**：[MDN Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)

#### C.18 补充 — "忘写 await" 三大危害 ✅
- **日期**：2026-06-03（开场热身回测时补完）
- **置信度**：High
- **掌握要点**：
  - 忘 await → 拿到的是 **Promise 对象，不是值**；且执行那一刻通常是 **`pending`**（不是 fulfilled，因为没等）。实测 `Promise { <pending> }` + `result + 1 = [object Promise]1`。
  - 💀 **三大危害**（`forgot-await.mjs`）：①显眼型 `price*2 = NaN`；②**致命型**：`if (hasPermission())` 里是 Promise 对象，**对象永远 truthy → 越权放行所有人**（哪怕函数返回 false）；③静默型：reject 没人接，接口假装成功返回 200。
  - **护栏**：TS + ESLint `@typescript-eslint/no-floating-promises`（NestJS 默认配）专抓"创建了 Promise 却没处理"。
- **来源**：实验实测（`exercises/C-async/forgot-await.mjs`）

#### C.19 — Promise 四兄弟（all / allSettled / race / any）✅
- **日期**：2026-06-03
- **置信度**：High（前端 Promise 底子深，几乎降维；唯一反直觉点"all 不取消"实验纠正）
- **掌握要点**：
  - **总主线**：等所有人(`all`/`allSettled`) vs 看第一个(`race`/`any`)
  - **`all`** = fail-fast：全 fulfilled → 结果数组（**保持传入顺序**，非完成顺序）；任一 reject → **立即**短路 reject。场景：**缺一不可**（扣库存+扣余额）。
  - ⚠️⚠️ **核心误区已纠正**：`all` reject **不会取消**其他任务！Promise **无取消机制**，任务由 libuv（如 setTimeout）在跑，`all` 只是"裁判"。实测 `all-no-cancel.mjs`：B 在 115ms 失败，A/C 仍跑满 2000ms。→ 慢查询仍占着连接/内存。伏笔：真要取消用 **AbortController（C.22）**。
  - **`allSettled`** = **永不 fail-fast，永远 resolve**（不进 catch）；每项是 `{status:'fulfilled',value}` 或 `{status:'rejected',reason}`。场景：**尽量多拿、部分失败可接受**（仪表盘、批量通知）。
  - **`race`** = **第一个 settled 说了算（不挑好坏）**；最快的若是失败，race 也 reject。经典用途：**超时控制**（真任务 vs 定时 reject 闹钟赛跑）。
  - **`any`** = **第一个 fulfilled 才赢**，失败先忽略；**全部失败**才 reject，且 reject 出 **`AggregateError`**（`.errors` 装所有失败原因）。场景：**失败兜底/failover**（多镜像源）。
  - ⭐ **进阶细节**：`any` = "谁先成功用谁"，**不等于严格优先主库**；要严格优先用**顺序 try/catch**（先 await 主库，catch 再 await 备库），那是无并行的另一种模式。
  - 组合实战 `race-any-combo.mjs`：每个库 `withTimeout` 加 3s 超时（race）+ `any` 主备兜底。
- **来源**：[MDN Promise.allSettled](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled) / [Promise.any](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/any) / [Promise.race](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race)

#### C.20 — `util.promisify` ✅
- **日期**：2026-06-03
- **置信度**：High（学生**自己手写**推导出包装套路，再揭示 promisify = 自动化）
- **掌握要点**：
  - 缺的那座桥：C.16（error-first 回调）↔ C.17（Promise）。海量老库只给回调没给 Promise 版。
  - **手写包装**（学生亲手推导）：`return new Promise((res, rej) => { oldFn(args, (err, data) => err ? rej(err) : res(data)) })`。⚠️ 必须 `rej(err)` 传错误对象（呼应 C.16 的 err.code），不能 `rej()` 空手。
  - **`promisify(fn)` 一行 = 上面那一整坨**。两条前提：①回调是**最后一个参数** ②签名 `(err, result)`，err 第一位。破坏任一条 → 出错（如怪函数 `(data, error)` 顺序反 → promisify 把 data 当 err 去 reject）。
  - **现代现实**：核心模块多自带 promises 版（`fs.promises`/`dns.promises`/`timers/promises`），优先用官方；promisify 主救**老第三方库**。
  - **this 陷阱**：promisify 对象方法 → `promisify(obj.method).bind(obj)`。后门 `util.promisify.custom`（库作者用）。
- **来源**：[Node.js util.promisify](https://nodejs.org/api/util.html#utilpromisifyoriginal)

#### C.21 — 异步错误处理 ✅ ⭐ 后端核心错误观
- **日期**：2026-06-03
- **置信度**：High（含一次重要误区纠正 + 退出码回炉）
- **掌握要点**：
  - ⚠️⚠️ **版本敏感**：**Node 15+ 默认** `--unhandled-rejections=throw` —— 没人 `.catch`/`try-catch` 的 rejection → **直接崩进程（退出码 1）**。Node 15 前只 warning 不崩。实测 `unhandled-rejection.mjs`：同步 log 先打印，随即崩，后续定时器不触发。又一"版本会变"实例。
  - 后端切肤之痛：API 服务器里一个漏 `.catch` 的 rejection → **整个进程崩 → 所有在途请求中断**。
  - **全局兜底**：`process.on('unhandledRejection', (reason,p)=>...)` / `process.on('uncaughtException', err=>...)`。
    - ⚠️ **是"留遗言"不是"续命"**：官方警告 uncaughtException 后进程状态未定义/可能损坏，续跑 → 内存泄漏/数据错乱/僵尸。
    - ✅ 正解 **"let it crash"**：记日志/上报 → 优雅关闭（呼应 A.6）→ **非 0 退出** → PM2/Docker/K8s 重启干净实例。
    - 来源：[Node process docs — Warning: uncaughtException correctly](https://nodejs.org/api/process.html#warning-using-uncaughtexception-correctly)
  - ⭐ **操作型 vs 程序员错误**（思想核心）：
    - **操作型**（网络断/文件不存在/输入非法/订单查不到）→ **优雅处理 + 恢复**（返回 4xx/5xx，**服务器不崩**）
    - **程序员**（`undefined.foo`/忘 await/类型错）→ **修代码**；运行时只能崩溃重启
    - 心法：**好后端绝大多数"错误"是操作型，都该优雅处理、永不崩服务器**；该崩的只有无法挽救的程序员错误/未知状态。
  - **容错骨架** = 优雅处理操作型错误 + 全局兜底网接漏网 + 退出码 + 进程管理器重启。
  - 文件：`unhandled-rejection.mjs`（崩溃实证）+ `global-safety-net.mjs`（兜底 + `process.exitCode=1`）。
- **来源**：[Node.js process events](https://nodejs.org/api/process.html#event-unhandledrejection)

#### ⭐ 退出码（Exit Code）回炉 ✅（A.6 遗留，C.21 时学生主动说忘了 → 重讲焊死）
- **日期**：2026-06-03
- **置信度**：High
- **掌握要点**：
  - 退出码 = 进程退出时给"启动者"（终端/父进程/Docker/CI）的整数信号：**`0`=成功，非 `0`=失败**。Unix 全宇宙统一，**非 Node 特有**。
  - Node 自动：正常跑完 → `0`，崩 → `1`。`$?`（bash）/ `$LASTEXITCODE`（PowerShell）读上条退出码。
  - 用途：命令串联 `A && B`（B 仅在 A 返 0 时跑）、CI 红绿灯、**PM2/K8s 靠非 0 退出判定"崩了"→ 自动重启**（这是 let-it-crash 能成立的底层机制）。
  - 设置：`process.exit(1)`（立刻拔电源、切断 pending 异步，危险）vs `process.exitCode=1`（记下码、等事件循环跑完优雅退出，**推荐**）。
  - 💡 **澄清重大混淆**：学生原以为"退出码 0 = 成功 = 服务一直运行"。纠正：**退出码只在进程退出那刻存在，运行中的进程没有退出码**。两类程序 —— ①**跑完即退的脚本**（demo/迁移/CLI，干完给码）②**常驻服务**（HTTP server，正常永不退出、**运行中无退出码**，只在停止那刻才有：优雅停=0 / 崩=非0）。小测"运行中服务器退出码"→ 选 **C 还没有退出码** ✅。
  - 记法：**退出码 = 进程"死亡证明"上的死因；活着的进程没有死亡证明。**

#### C.22 — AbortController 取消 ✅ 🏁 C 域收官
- **日期**：2026-06-03
- **置信度**：High（前端 fetch+signal 经验直接迁移；协作式取消本质一次答对）
- **掌握要点**：
  - 填上 C.19 的坑：Promise 无内置取消机制，**AbortController = JS（浏览器+Node 通用）官方取消信号方案**（Node 15+ 全局对象）。
  - **三件套（遥控器比喻）**：`controller`（遥控器，自己留着）/ `controller.signal`（信号线，交给操作）/ `controller.abort(reason?)`（按按钮）。被取消的操作抛 **`AbortError`**（`err.name='AbortError'` / `err.code='ABORT_ERR'`）。
  - ⭐⭐ **协作式取消（Cooperative Cancellation）**：`abort()` 不强行掐死，只发通知；**操作必须主动"接信号线"才会停**，没接线的操作 abort 无效。与 SIGKILL 强杀是两个世界。学生一次答对。
  - **自己的函数怎么接线**：`signal.addEventListener('abort', () => { 清理资源; reject(signal.reason) }, {once:true})` + 进入时先查 `signal.aborted`。⭐ **取消时必须清理资源**（clearInterval/关连接），这才是后端取消的真正目的（释放占用），光 reject 不清理 = 资源泄漏。
  - **现代捷径**：`AbortSignal.timeout(ms)`（自动超时，替代 C.19 手写 race 超时）；`AbortSignal.any([s1,s2])`（组合多取消源）。
  - ⭐ **实测纠错（verify 经典案例）**：`timers/promises` `delay()` 被取消时**抛的 `err.name` 永远是 `AbortError`**（不管原因）；真正原因（超时 vs 手动）藏在 **`err.cause`**（`err.cause.name='TimeoutError'`）或 `signal.reason`。`AbortSignal.timeout` 的 `signal.reason` 是 `TimeoutError` DOMException（code 23）。tutor 注释原写 TimeoutError 被实测打脸 → 查证修正。
  - **后端价值**：请求超时 / **客户端断开就停下游活**（`req.signal` 一路传到 DB query，省资源）/ 作废过期请求。NestJS 控制器可注入 signal 串下游。
  - 协作式细节：DB 真能否中断查询取决于**驱动是否支持 signal**；不支持时至少应用层立即止损（不再 await、不处理废结果）。
  - 文件：`abort-basic.mjs`（三件套）/ `abort-custom.mjs`（自定义可取消函数+清理+reason）/ `abort-timeout.mjs`（AbortSignal.timeout + err.cause 纠错）。
- **来源**：[Node.js AbortController](https://nodejs.org/api/globals.html#class-abortcontroller) / [MDN AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) / [timers/promises](https://nodejs.org/api/timers.html#timerspromisessettimeoutdelay-value-options)

### D. Core Built-in Modules

#### D.23 — `fs` 文件系统 ✅
- **日期**：2026-06-03
- **置信度**：High（同步阻塞危害 + TOCTOU 陷阱均一次答对/答到点）
- **掌握要点**：
  - ⭐⭐ **同步 vs 异步的后端真相**：`xxxSync` 不是"让这一个用户等"，而是**冻结整个单线程事件循环 → 卡住所有并发用户**。实测 `sync-blocks-all.mjs`：同步读 ×40（1120ms）期间心跳 **0 次**；异步读 ×40（1256ms）期间心跳 **63 次**。兑现 C.18"Sync 真冻结事件循环"。
  - **何时可用 Sync**：①服务启动/初始化（还没接客，无并发可阻塞，如读配置）②一次性 CLI/构建脚本（无并发）。**铁律：请求处理链路上禁用 Sync。**
  - **读 + 编码**（呼应 A.5）：`readFile(path)` 不给编码 → **Buffer**（原始字节）；给 `'utf-8'` → **string**。文本给编码，二进制（图片/hash/转发）要 Buffer 别解码。字节数≠字符数（中文 UTF-8 占 3 字节）。
  - **写**：`writeFile` **默认覆盖**（flag `'w'`，清空重写）；追加用 `appendFile` 或 `writeFile(..,{flag:'a'})`。flag：`'w'` 覆盖 / `'a'` 追加 / `'wx'` 已存在则报错。写日志用 append 别用 write。
  - **目录**：`mkdir(p,{recursive:true})`（多层+幂等不报错）、`readdir(p,{withFileTypes:true})`（Dirent，`isDirectory()`/`isFile()`）、`rm(p,{recursive:true,force:true})`（删树）。
  - **stat**：`stat(p)` → `isFile()`/`isDirectory()`/`size`(字节)/`mtime`(修改时间)。
  - ⭐ **TOCTOU 反模式**：`if(existsSync(p)) readFile(p)` 两宗罪 —— ①existsSync 同步阻塞 ②**检查与使用之间文件可能被删/改（Time-Of-Check To Time-Of-Use 竞态）**，检查结果用时已可能是谎言。**正解：直接 `try{readFile}catch(e){if(e.code==='ENOENT')兜底 else throw}`**（EAFP "先斩后奏"，呼应 C.16 err.code + C.21 操作型错误）。
  - **三套 API 复习**（C.17 已学）：回调 / `xxxSync` / `node:fs/promises`（现代首选）。
- **文件**：`exercises/D-builtins/` —— `sync-blocks-all.mjs` / `read-encoding.mjs` / `write-vs-append.mjs` / `dirs-and-stat.mjs` / `toctou-pattern.mjs`
- **来源**：[Node.js fs](https://nodejs.org/api/fs.html) / [fs/promises](https://nodejs.org/api/fs.html#promises-api)

#### D.24 — `path` 跨平台路径 ✅
- **日期**：2026-06-04
- **置信度**：High（唯一 miss：resolve 扫描方向初判反，实测当场纠正后焊死）
- **掌握要点**：
  - ⭐ **为什么有 path**：分隔符跨平台 —— **Win `\` / Linux `/`**。硬编码 `'a'+'\\'+'b'` 在 Linux 上 `\` 是合法文件名字符 → 整串当一个名字找 → `ENOENT`。前端桥：前端 URL/import 永远 `/`,但 OS 文件系统不同。
  - **`path.join`** = 纯粘合,用 **`path.sep`(跟运行系统走,不是写代码的系统)** 拼 + 自动 normalize(清重复/多余斜杠)。`path.win32`/`path.posix` 强制某平台规则(演示/跨平台生成用)。
  - **`path.resolve`** = 解析成**绝对路径**。⭐⭐ **从右往左**扫描,每段往前贴,**一旦凑成绝对路径就收工**(左边的不看);贴到头还相对 → 拿 **`process.cwd()`** 垫底。实测 `('/first','/second','third')→C:\second\third`(/first 被丢)。
  - ⭐ **Windows 专属坑**：`resolve('/a','b')→C:\a\b` —— 开头的 `/` 在 Win 不是"文件系统根"而是"**当前盘符根**",Node 自动补 `C:`。同行 Linux 上是 `/a/b`(无盘符)。Win 开发 / Linux 部署最易栽。
  - **锚定脚本**(呼应 A.5)：读"和代码放一起"的文件,永远 `path.join(import.meta.dirname, 'x')`(ESM,Node 20.11+;CJS 用 `__dirname`)—— 不受 CWD 影响 + 跨平台。`'./x'` 的 `./` 是相对 **CWD**(运行命令处),换目录运行就崩。
  - **拆路径**：`dirname`/`basename`/`basename(p,ext)`/`extname`/`parse`(→`{root,dir,base,name,ext}`)。**extname 三边界**：`'a.tar.gz'→'.gz'`(只认最后一个点)/ `'.gitignore'→''`(开头点不算)/ `'Makefile'→''`(无点)。上传校验须 `extname().toLowerCase()`(大小写不可信)。
  - ⭐⭐ **Path Traversal(目录穿越)攻防**(后端安全必修)：用户传 `../../...` 或**绝对路径**,`join`/`resolve` 忠实处理 → 逃出上传目录够到任意文件。**`join`/`resolve` 没 bug,bug 是"把用户输入当可信路径片段"**(呼应 A.1 信任模型)。防御 = **resolve 成绝对路径 + `startsWith(base + path.sep)` 关门检查**(`+sep` 防 `uploads-evil` 前缀绕过);等价写法 `path.relative` 结果以 `..` 开头/绝对 = 在外面。越界 = 操作型错误(C.21)→ 返 4xx 不崩。配套 `basename(用户输入)` 削目录;扩展名校验 ≠ 真校验(要看 magic bytes)。
  - ⭐ **通用安全原则**(实测焊死)：**黑名单(列举已知坏,如 `includes('..')`)永远列不全 —— 绝对路径攻击 0 个 `..` 即绕过;白名单/验证最终结果(resolve 后是否落在允许范围)才靠谱,只认目的地不猜手法**。
  - **其余成员**：`path.sep` / `path.delimiter`(PATH 分隔符 Win`;`/Linux`:`)/ `path.isAbsolute` / `path.normalize` / `path.relative`。
- **文件**：`exercises/D-builtins/` —— `path-join.mjs` / `join-vs-resolve.mjs` / `path-decompose.mjs` / `path-traversal.mjs`
- **来源**：[Node.js path](https://nodejs.org/api/path.html) / [path.resolve](https://nodejs.org/api/path.html#pathresolvepaths)

#### D.27 — `events`（EventEmitter）✅
- **日期**：2026-06-04
- **置信度**：High（前端 addEventListener / Vue $emit 直接迁移，几乎降维；4 个理解检查全对）
- **掌握要点**：
  - **EventEmitter = Node 版观察者 / 发布-订阅模式**，核心价值 = **解耦**(触发方不知道、不关心谁在听、有几个听)。前端桥：`addEventListener`、Vue `$emit`、Vue2 事件总线就是这个。
  - **API ↔ 前端对应**：`.on(名,fn)`=addEventListener / `.emit(名,...args)`=$emit(数据原样传给每个监听器) / `.once`=听一次自动卸 / `.off(名,fn)`=removeListener / `.listenerCount(名)`。同事件多监听器**按注册顺序**执行。
  - ⭐⭐ **`emit` 是同步的**(实测 `emitter-basic.mjs`)：`emit` 当场、同步、按序把所有监听器跑完才返回(`2.emit之后` 排在监听器后面)，**不碰队列**(对比 `setTimeout` 丢 timers 队列)。内部就是个同步 for 循环。→ 监听器里别干同步重活,否则冻结事件循环卡所有用户(呼应 D.23/事件循环)。监听器内部可写异步代码,但"调用监听器"这步同步。来源：[nodejs.org/api/events](https://nodejs.org/api/events.html)。
  - ⭐⭐ **`'error'` 事件特殊待遇**(实测 `emitter-error.mjs` 崩+退出码1)：普通事件没监听器=静默无事;唯独 **`'error'` 没监听器 → Node 直接 throw + 栈 + 进程退出**。设计哲学=**静默失败是后端噩梦,响亮地崩 > 偷偷地烂**(呼应 C.21);是"强制函数"逼你处理错误。**铁律:streams/sockets/http 这些会 emit 'error' 的 emitter 必挂 `.on('error')`,否则一个意外崩全进程**。来源：[error events](https://nodejs.org/api/events.html#error-events)。
  - ⚠️ **内存泄漏 + MaxListeners**(实测 `emitter-lifecycle.mjs`)：`on` 永久挂着直到 `off`;不停加不卸 → 泄漏(闭包攥着引用不放 GC + 还一直被触发,= 前端"幽灵组件"bug)。Node 安全网:单事件 >10 监听器 → `MaxListenersExceededWarning`(**警告非报错,但是坏味道信号**),正当需要用 `setMaxListeners(n)`。`off` ⚠️ **必须传同一函数引用**(新匿名箭头对不上,卸不掉);要卸就留具名引用,一次性用 `once`。**纪律 = 前端 mounted 加监听 / beforeUnmount removeEventListener**(学生秒答出)。
  - **现代桥接 async**(实测 `emitter-promise.mjs`)：`once(emitter,名)` 返回 **Promise**(可 `await` 一个事件,resolve 值=emit 参数数组),支持 `{signal}`(呼应 C.22);`events.on(emitter,名)` 返回**异步迭代器**(`for await...of`)。
  - 🌱 **NestJS 铺垫**：`@nestjs/event-emitter` + `@OnEvent('x')` = 同一套解耦机制(下单模块 emit,发邮件/加积分模块各自 listen,互不 import)。
- **文件**：`exercises/D-builtins/` —— `emitter-basic.mjs` / `emitter-error.mjs` / `emitter-lifecycle.mjs` / `emitter-promise.mjs`
- **来源**：[Node.js events](https://nodejs.org/api/events.html) / [error events](https://nodejs.org/api/events.html#error-events) / [events.once](https://nodejs.org/api/events.html#eventsonceemitter-name-options)

#### D.26 — `crypto`（哈希 / 密码 / 随机）✅
- **日期**：2026-06-04
- **置信度**：High（开场"用加密存密码"经典误区当场纠正为哈希；后续推理全对）
- **掌握要点**：
  - ⭐⭐ **哈希(单向、不可逆) vs 加密(双向、可逆)**：密码存储用**哈希**,不用加密。误区:学生初答"加密+解密工具"(常见错)→ 纠正:加密可逆,**库+钥匙一起泄露 → 全部明文还原**;哈希不可逆,泄露只拿到一堆 hash。**关键认知:存密码根本不需要"解密"——登录是"重算 hash 比对",不是解出原文。"回不去"是核心安全特性,理想下连公司自己都不该知道用户密码**。彩蛋:网站"忘记密码"发回**原密码** = 它能还原 = 危险信号。**绝不存明文**。
  - **偷懒哈希照样被破**(实测 `crypto-password.mjs`)：plain `SHA-256(密码)` 两宗罪 —— ①**确定性**(同密码→同 hash)→ **彩虹表**(预存 常见密码→hash 表)秒查;②**快**(SHA-256 算 10 万次仅 ~359ms)→ 暴力破解友好。
  - ⭐ **正确做法 = salt + 慢哈希**(两个武器各破一种攻击)：
    - **salt(盐)**:每个用户一段**随机数据**(`randomBytes`),拌进密码再哈希 → 同密码也得不同 hash(实测 userA/userB 都 `hunter2` 但存值完全不同)→ **破彩虹表**。盐不用保密,和 hash 一起存(`盐:hash`)。
    - **慢哈希**:`scrypt`(Node 内置)/`bcrypt`/`argon2`(npm,argon2 公认最优),**故意又慢又吃内存**(scrypt 一次 ~75ms vs SHA-256 ~3.6μs,慢约 2 万倍)→ 正常登录无感,暴力破解致命 → **破暴力破解**。
  - **登录校验**:用**同一个盐**重算 hash,和库里比对 → 相等放行。**全程从不解密**。
  - ⚠️ **生产红线**：①慢哈希必须用**异步** `scrypt`(回调/promisify),`scryptSync` 会**冻结事件循环**(呼应 D.23;实测连上场景:100 并发登录 ×75ms 串行 ≈ 7.5s 全服务器装死,含非登录流量 + 健康探针超时被重启)②比对用 `crypto.timingSafeEqual`(恒定时间,防时序攻击)。
  - **安全随机**(实测 `crypto-random.mjs`)：`Math.random()` = 伪随机 PRNG,**可预测**(观察几个输出可反推内部状态、预测后续)→ **安全场景禁用**。`crypto` 给密码学安全随机:`randomBytes(n)`(盐/token,hex 或 base64url)、`randomUUID()`(ID/请求ID,Node 14.17+)、`randomInt(min,max)`(验证码,无取模偏差)。**铁律:token/salt/密钥/验证码/会话ID 一律 crypto,绝不用 Math.random**。活案例:重置 token 用 Math.random → 攻击者反推序列 → 预测受害者 token → **账户接管**(无需知道原密码)。
  - 🌱 **NestJS 铺垫**：`AuthService` 用 `bcrypt.hash/compare` 或 `argon2`,底层就是 salt + 慢哈希(bcrypt 把盐编进输出串)。= Phase 4 Q 域认证地基。
- **文件**：`exercises/D-builtins/` —— `crypto-password.mjs`（SHA-256 vs salt+scrypt + 登录校验）/ `crypto-random.mjs`（randomBytes/UUID/Int vs Math.random）
- **来源**：[Node.js crypto](https://nodejs.org/api/crypto.html) / [crypto.scrypt](https://nodejs.org/api/crypto.html#cryptoscryptpassword-salt-keylen-options-callback) / [crypto.randomBytes](https://nodejs.org/api/crypto.html#cryptorandombytessize-callback)

---

## ⚠️ Knowledge Gaps

### High Severity

（暂无 —— 学生节奏稳，已掌握的概念扎实）

### Medium Severity

- **事件循环的相位细节**：每个相位具体处理什么类型回调，目前只到名字层面
  - 计划：后续讲 `http`/`net` 时让"poll 相位回调"的形象更具体
- **TS + ESM 后缀地狱**：06-01 仅打预防针（TS 源码无后缀 import，编译成 ESM 后必须 `.js`）。等真实项目/NestJS 时深入（tsconfig 相关选项）。
- **"阻塞 vs 顺序化"用词**：06-02 学生把串行 `await` 说成"阻塞"，已纠正（`await`=挂起交还事件循环，`Sync`=真阻塞）。概念对、用词需巩固，下次回测。
- **`race` 失败陷阱**：06-03 已讲"第一个完成的若是失败，race 也 reject"，需偶尔回顾。
- **`any` 的"优先"语义**：06-03 已点破 any=谁先成功用谁 ≠ 严格优先主库。进阶细节，了解即可。

### Low Severity（B 域新增易混点）

- **CJS 自动补后缀名单反直觉**：学生原以为补 `.cjs/.mjs`，实为 `.js/.json/.node`。已实验纠正，偶尔回顾即可。
- **把 CJS 解析规则套到 ESM**：06-01 第 5 题暴露（以为 ESM 也补后缀）。已实验打脸纠正——这是 CJS→ESM 头号坑，NestJS/TS 项目会再遇。
- **`path.resolve` 扫描方向**：06-04 初判"左→右找第一个绝对段"，实测 `('/first','/second','third')→C:\second\third` 纠正为**右→左、遇绝对即停**。纠正后预测题一次答对，已焊死，偶尔回顾即可。

### Recently Resolved（已解决）

- ✅ **"用加密存密码"误区**（D.26）：06-04 学生初答"加密+解密工具"存密码 → 当场纠正为**哈希(单向)**,讲透"加密可逆=泄露即还原""存密码不需解密""回不去是特性"。学生随即自己推出"加密泄露更严重",并答对后续 salt/慢哈希/Math.random 隐患全部检查。**已焊死**。
- ✅ **退出码（exit code）概念**（A.6 遗留模糊）：06-03 C.21 时学生主动说忘了 → 回炉重讲。澄清"运行中进程无退出码""脚本 vs 常驻服务"两类，小测答对，**已焊死**。
- ✅ **"unhandled rejection 无影响"误区**：06-03 学生原以为进程正常退出，`unhandled-rejection.mjs` 实测崩溃（退出码 1）纠正。
- ✅ **"忘写 await" 陷阱**（06-02 遗留）：06-03 热身补完，三大危害（NaN/越权/静默吞错）+ truthy 原理实测，学生全部答对。
- ✅ **"all reject 取消其他任务" 误区**：06-03 学生原以为会取消，`all-no-cancel.mjs` 实测纠正（Promise 无取消机制）。
- ✅ **静态/动态边界混淆**（05-29 遗留）：06-01 开场回测"require 放 if"，学生一次答对，**已彻底焊死**。
- ✅ **CJS ↔ ESM 互操作**（B.13）：05-29 已系统覆盖，从"完全未学"升级到掌握。

### Low Severity

- libuv 内部结构（线程池数量、`UV_THREADPOOL_SIZE` 等）—— 太底层，后期再补
- V8 编译过程（解释器 → 优化编译器）—— 性能调优时再讲

---

## 🛠️ Hands-on Projects

### 已完成（Mini-exercises）

所有文件位置：`C:\project\NODE\exercises\A-runtime\` ✅

| 文件 | 域 | 内容 |
|---|---|---|
| `event-loop.mjs` | A.3 | ESM 顶层事件循环基础测试 |
| `event-loop-io.mjs` | A.3 | ESM 在 I/O 回调内的事件循环 |
| `event-loop-slow.mjs` | A.3 | ESM + 5ms busy-wait |
| `event-loop.cjs` | A.3 | CJS 版本（对比 ESM） |
| `event-loop-slow.cjs` | A.3 | CJS + 50ms busy-wait（教科书结果） |
| `process-argv.mjs` | A.6 | argv 数组基础观察 |
| `process-argv-parsed.mjs` | A.6 | `util.parseArgs` 演示 |
| `process-env.mjs` | A.6 | env + 默认值兜底模式 |
| `.env` | A.6 | 测试用 dotenv 文件（不进 git） |
| `.env.example` | A.6 | dotenv 模板（可 commit） |
| `exit-danger.mjs` | A.6 | `process.exit()` 切断异步的坑 |
| `exit-safe.mjs` | A.6 | `process.exitCode` 安全退出 |
| `signal-demo.mjs` | A.6 | SIGINT 拦截 + 优雅退出 |
| `path-demo/read-test.mjs` | A.5 | 相对路径 = CWD 的演示（坏例子） |
| `path-demo/read-test-fixed.mjs` | A.5 | `import.meta.dirname` 修正版 |
| `path-demo/data.txt` | A.5 | 测试数据文件 |
| `buffer-demo.mjs` | A.5 | Buffer vs string（编码对比） |

**B 域文件位置：`C:\project\NODE\exercises\B-modules\`** ✅（2026-05-29）

| 文件 | 域 | 内容 |
|---|---|---|
| `require-in-if.cjs` | B.9 | require 是运行时函数，能放 if（成功） |
| `import-in-if.mjs` | B.10 | 静态 import 放 if → SyntaxError（连首行都不打印） |
| `math-named.cjs` | B.9 | exports 挂属性式具名导出 |
| `exports-trap.cjs` | B.9 | `exports = {}` 断链陷阱 → 返回 `{}` |
| `use-math.cjs` | B.9 | 消费 CJS 模块 + 验证陷阱 |
| `math.mjs` / `use-math.mjs` | B.10 | ESM 具名导出/导入 + 命名空间 |
| `modlib.mjs` / `use-modlib.mjs` | B.10 | default + 具名混合导入一行搞定 |
| `resolve-test/require-global.cjs` | B.11 | 全局包 require 不到（PATH ≠ 模块解析） |
| `resolve-test/probe.cjs` + thing.js/data.json/only-cjs.cjs/only-mjs.mjs | B.11 | require 自动补后缀名单 = .js/.json/.node |
| `resolve-test/esm-noext.mjs` / `esm-withext.mjs` / utils.js | B.11 | ESM 后缀必写全（无则 ERR_MODULE_NOT_FOUND） |
| `pnpm-demo/`（pnpm init + express） | B.14 | 真实 .pnpm 结构 + content-type 多版本共存 |

**C 域文件位置：`C:\project\NODE\exercises\C-async\`** ✅（2026-06-02）

| 文件 | 域 | 内容 |
|---|---|---|
| `error-first.cjs` | C.16 | error-first 回调成功/失败两路 + 同步先于回调 + err.code=ENOENT |
| `trycatch-fail.cjs` | C.16/C.21 | try/catch 抓同步错 ✅ 抓异步回调错 ❌（实测进程崩溃） |
| `fs-promises.mjs` | C.17 | fs/promises .then 链 + async/await + try/catch 抓异步错（顺带揭露 node v16 真凶） |
| `sequential-vs-parallel.mjs` | C.18 | 串行 2s / Promise.all 1s / 伪并行 2s 实测计时 |
| `forgot-await.mjs` | C.18 | 忘 await 三大危害：NaN / 越权放行(truthy) / 静默吞错 |
| `all-no-cancel.mjs` | C.19 | all reject ≠ 取消其他任务（B 115ms 失败，A/C 仍跑满 2000ms） |
| `all-vs-allsettled.mjs` | C.19 | all fail-fast vs allSettled 全收集 输出对比 |
| `race-any-combo.mjs` | C.19 | race 超时 + any 主备兜底 组合（两场景实跑） |
| `promisify-demo.mjs` | C.20 | 手写包装 vs `promisify` 自动转换 等价 + 失败路径 catch err |
| `unhandled-rejection.mjs` | C.21 | 漏网 rejection → Node 15+ 崩进程（退出码 1，定时器不触发） |
| `global-safety-net.mjs` | C.21 | `process.on('unhandledRejection')` 兜底 + `exitCode=1` |
| `abort-basic.mjs` | C.22 | AbortController 三件套：controller/signal/abort，2s 操作 105ms 被取消 |
| `abort-custom.mjs` | C.22 | 自定义可取消函数：addEventListener('abort') 接线 + 清理资源 + signal.reason |
| `abort-timeout.mjs` | C.22 | AbortSignal.timeout 超时 + 实测 err.name=AbortError 真因在 err.cause |

**D 域文件位置：`C:\project\NODE\exercises\D-builtins\`** ✅（2026-06-03）

| 文件 | 域 | 内容 |
|---|---|---|
| `sync-blocks-all.mjs` | D.23 | 同步读×40 冻结事件循环（心跳 0 次）vs 异步×40（心跳 63 次） |
| `read-encoding.mjs` | D.23 | readFile 给编码→string / 不给→Buffer（字节≠字符，中文 3 字节） |
| `write-vs-append.mjs` | D.23 | writeFile 覆盖 vs appendFile 追加 |
| `dirs-and-stat.mjs` | D.23 | mkdir recursive / readdir withFileTypes / stat / rm 树 |
| `toctou-pattern.mjs` | D.23 | TOCTOU 反模式 → 直接 readFile + catch ENOENT 兜底 |
| `path-join.mjs` | D.24 | join 跨平台拼路径 + path.sep + win32/posix + 硬编码翻车 |
| `join-vs-resolve.mjs` | D.24 | join(纯粘合) vs resolve(绝对路径,右→左) + import.meta.dirname 锚定 |
| `path-decompose.mjs` | D.24 | dirname/basename/extname/parse + extname 三边界 + 上传校验+缩略图名 |
| `path-traversal.mjs` | D.24 | ⭐ 路径穿越攻击逃逸 + safe()(resolve+startsWith) / path.relative 两种防御 |
| `emitter-basic.mjs` | D.27 | on/emit + 多监听器按序 + ⭐ emit 同步(夹在 emit 前后之间) |
| `emitter-error.mjs` | D.27 | ⭐ 'error' 无监听器 → throw 崩进程(退出码1) vs 有监听器优雅处理 |
| `emitter-lifecycle.mjs` | D.27 | once 自动卸 / off 须同引用 / 匿名箭头卸不掉 / MaxListeners 泄漏警告 |
| `emitter-promise.mjs` | D.27 | events.once → Promise,await 一个事件(连回 C 域 async) |
| `crypto-password.mjs` | D.26 | ❌plain SHA-256(确定性+快) vs ✅salt+scrypt(同密码不同hash/故意慢) + 登录校验 |
| `crypto-random.mjs` | D.26 | randomBytes/randomUUID/randomInt(安全) vs Math.random(可预测,禁用) |

**配置文件（项目根）：**
- `C:\project\NODE\.gitignore` —— 包含 `.env` 等敏感文件忽略规则

### 计划中

| 项目 | 域 | 何时启动 |
|---|---|---|
| `/projects/mini-server/` | F (HTTP) | Phase 1 中段，原生 `http` 模块练手 |
| `/projects/nest-blog-api/` | J 起 | Phase 3 开始 |

---

## 🗺️ Study Plan（动态调整）

### Phase 1（当前）— 剩余主题

按推进顺序：

1. ~~A 域 Runtime Basics~~ ✅ **全部完成 2026-05-26**
2. ~~**B 模块系统**~~ ✅ **全部完成 2026-06-01**
   - ~~B.9 CommonJS~~ ✅ 05-29 / ~~B.10 ESM~~ ✅ 05-29 / ~~B.13 互操作~~ ✅ 05-29 / ~~B.12 package.json~~ ✅ 05-29
   - ~~B.11 模块解析算法~~ ✅ 06-01 / ~~B.14 包管理器对比~~ ✅ 06-01 / ~~B.15 语义化版本~~ ✅ 06-01
3. ~~**C 异步编程**~~ ✅ **全部完成 2026-06-03**（C.16-22，含 AbortController）
4. **D 内置模块** ⏭️ **下段首选** —— `fs` / `path` / `events` 重点
5. **F HTTP**（实战）—— 用原生 `http` 起一个最小服务
6. **H 错误处理**（部分已在 C.21 提前覆盖：操作型vs程序员错误、uncaughtException）

### 下次会话目标（继续 C 域 —— C.20 起）

- [x] A 域全部完成（A.1–A.8）✅ 2026-05-26
- [x] B 域全部完成（B.9–B.15）✅ 2026-06-01
- [x] **C.16 回调 + error-first** ✅ 06-02
- [x] **C.17 Promise（Node 特定模式）** ✅ 06-02
- [x] **C.18 串行 vs 并行**（金句：创建即启动）✅ 06-02
- [x] **C.18 补充 "忘写 await" 三大危害** ✅ 06-03
- [x] **C.19 `all` / `allSettled` / `race` / `any` 四兄弟** ✅ 06-03
- [x] **C.20 `util.promisify`** ✅ 06-03
- [x] **C.21 异步错误处理** ✅ 06-03（含退出码回炉）
- [x] **C.22 `AbortController` 取消** ✅ 06-03 —— 🎉 **C 域全清 = Phase 1 异步大关通过**

### 下次会话目标（D 域收尾 —— D.25 / D.28，然后进 F）

- [x] **D.23 `fs`** ✅ 06-03
- [x] **D.24 `path`** ✅ 06-04
- [x] **D.27 `events`（EventEmitter）** ✅ 06-04
- [x] **D.26 `crypto`** ✅ 06-04（⭐哈希vs加密/salt+慢哈希scrypt/安全随机/账户接管案例/NestJS 铺垫）
- [ ] ⚠️ 开场可回测：①"密码用哈希不用加密,'回不去'是特性;salt 破彩虹表 + 慢哈希破暴力破解" ②"慢哈希用异步版,否则冻结事件循环(D.23)" ③"token/salt 用 crypto 不用 Math.random"
- [ ] **D.25 `os`** + **D.28 `util`**（两个都较轻,可一次性收尾 D 域;util 补 inspect/types,os 补 cpus/platform/tmpdir 等）⭐ 下次首选
- [ ] 💡 **D 域收尾后即进 F（原生 http 起最小服务）** —— Phase 1 实战高潮 + 第一个 `/projects/mini-server/`（`server.on('request')` 正好复用 D.27 EventEmitter）

### ⚠️ 待办杂项

- ⚠️ **v16.18.1 必须保留**（学生有真实项目依赖，**不可删除**）。06-02 实测：nvm active 停在 v16 时劫持了 `node` 命令 → `import.meta.filename` 失效。
  - **根因**：nvm-windows `nvm use` 改的是**全局** active，且**不支持 `.nvmrc` 自动切换**（Win 痛点，A.7 已记）。学生上次为 v16 项目切过去后一直没切回。
  - **正确处理（非删除）**：学习/新项目 `nvm use 22.15.1`；v16 老项目 `nvm use 16.18.1`；**养成开终端先 `node -v` 确认版本的习惯**。
  - 当前已临时 `nvm use 22.15.1`。

---

## 👤 学生快照

- **姓名/称谓**：（暂未记录）
- **当前工作**：健身公司，做后台系统、H5 营销页、小程序
- **背景**：6 年前端（Vue 为主），TypeScript 基础扎实，近期完成 TS 深度学习
- **长期目标**：成为全栈工程师，独立交付产品；做健身领域的副业项目
- **驱动力**：AI 时代的职业抗风险
- **学习风格**：
  - 偏好系统化、循序渐进（不要碎片化跳跃）
  - **强 verify 习惯**（要求 tutor 引用规范、跑代码验证）
  - 接受被纠正、能在实验中自我修正
  - 喜欢 hands-on
  - **偏好可视化学习**（2026-06-04 提出）：纯文字易疲劳、阅读低效；复杂/有方向/有流程的概念配 HTML 图示或可交互页（存 `/visuals/`）更清晰高效
- **学习方式**：碎片化、有空就学，时间不固定（不再按固定时长安排）
- **环境**：Windows + bash & PowerShell 都用 + Node 22.15.1

---

## 📝 Tutor 自检（每次更新）

### 我这次教错的地方（已修正）

- ⚠️ 教 `nextTick` 优先级时没区分 ESM/CJS，导致预测错误。学生实验暴露 → 我用 4 组对照实验修正。**这是本次最值得记录的教训。**
- ⚠️ 第一次给命令时默认 PowerShell，学生用 bash 报错。
- ⚠️ 用了"宏任务"术语，没提它是非规范用词。学生主动质疑才补充。
- ⚠️ **A.6 时让学生"新建文件"却没用 Write 实际帮他建好**，学生跑命令时报 `MODULE_NOT_FOUND`。

### 05-29 自检（B.9/B.10）

- ✅ **做对了**：每个"具体行为"都先 Write 建文件 + 在 Node 22.15.1 实跑再讲（彻底修正 A.6 那次"让学生建文件却没帮建"的错）。
- ✅ import-in-if.mjs 那个"连首行都不打印"的实验，是本次最有冲击力的教学瞬间，值得复用此手法。
- 观察：学生 ESM 部分明显轻松（前端底子），CJS 的 exports 陷阱接受也顺畅。

### 06-01 自检（B.11/B.14/B.15）

- ✅ **全程"具体行为先跑代码再讲"**：require 补后缀名单、ESM 不补后缀、全局包 require 失败、pnpm 多版本共存全部实测实证，未靠记忆断言。
- ✅ 开场回测"require 放 if"成功巩固 05-29 混淆点。
- ✅ 学生两次主动提问（pnpm 多版本、lock 是否提交）时，先答透再回到原教学问题，没打乱节奏。
- ⭐ **观察**：学生开始主动追问"机制原理"（不止"怎么用"），后端工程师思维萌芽，值得持续鼓励 + 多抛"为什么这样设计"的问题。

### 06-02 自检（C.16/C.17/C.18）

- ✅ **全程"先跑代码再下结论"**：error-first 两路、try/catch 异步失效（进程崩溃）、串行 vs 并行计时全部实测。
- ⭐ **最有价值瞬间**：fs-promises.mjs 翻车 → 不靠猜、跑 `node -v` 排查 → 揭发"默认 node 是 EOL v16"。把一次"教学事故"变成了"真实后端调试演练 + 印证版本待办"，三重收益。这是本次最值得复用的手法。
- ⚠️ **我埋的坑**：demo 用了 `import.meta.filename`，没料到学生默认环境是 v16（tracker 一直以为是 22）。教训：**涉及版本敏感 API（import.meta.* 等）前，先确认当前 active 的 node 版本**，别假设 tracker 记的就是当前 active。
- ✅ 及时纠正学生"阻塞"用词 → "挂起/顺序化"，且讲清后端后果差异。
- 观察：学生 11 个预测全对，前端 Promise 底子让 C.17/C.18 几乎降维；"创建即启动"金句一点就透。

### 06-03 自检（C.18 补充 + C.19）

- ✅ **"all 不取消" 误区靠实验当场纠正**：学生答"会取消"，`all-no-cancel.mjs` 实测 A/C 跑满 2000ms 打脸 → 顺势引出 Promise 无取消机制 + AbortController 伏笔。本次最佳教学点。
- ✅ **Socratic 到位**：让学生从仪表盘场景自己推出 allSettled 的需求，再揭示名字，比直接灌强。
- ✅ 复用了"先跑代码再下结论"，pending vs fulfilled 也用 `node -e` 实测纠正。
- ⚠️ **node 又是 v16**（第二次了）：开场必须 `node -v`，这次靠跑 forgot-await 才发现。已成固定开场动作。
- ⚠️ **bash + Windows 反斜杠路径被吃**：`node C:\...\x.mjs` 路径 mangled。教训：bash 里一律用正斜杠相对路径（`exercises/...`）。
- 观察：学生 10 个互动里 8 个全对，2 个（取消/pending）是 Node 视角反直觉点，实验一跑就通。前端 Promise 底子让本节几乎降维。

### 06-03 自检（续：C.20 + C.21，同日加场）

- ✅ **C.20 让学生先手写再揭示工具**：先逼学生自己写 `loadConfigAsync` 包装，写出来后才说"这就是 promisify 一行的本质"。学生对"自己推导出来的东西"印象远深于直接给 API。手法值得复用。
- ✅ **C.21 误区实验**："unhandled rejection 无影响"→ 实测崩溃退出码 1 打脸，冲击力强。
- ⭐ **最佳处理**：学生中途主动说"退出码忘了" → **立刻停下回炉**，没有硬推进度。回炉中发现更深的混淆（以为"退出码0=服务一直运行"），用"脚本 vs 常驻服务"两类 + "运行中无退出码"澄清，小测确认。**尊重学生的"我忘了"信号、就地补漏**，比赶进度更重要。
- ⚠️ **节奏偏猛**：一天三节（C.19+20+21）。学生扛住了（前端底子+实验驱动），但 C.21 信息密度大（崩溃/兜底/let-it-crash/操作型vs程序员/退出码五块）。下次 C.22 单节即可，留余量。
- 观察：学生"操作型 vs 程序员错误"一次答对，后端错误观建立得很快。这是从"代码能跑"到"服务稳定"的思维跃迁，值得后续在 D/F/NestJS 反复呼应。

### 06-03 自检（续：C.22，C 域收官）

- ✅ **前端经验迁移满分**：开场用"前端 fetch+signal 取消"切入，学生立刻有共鸣，三件套一讲就通。这种"你前端早就会、只是没系统化"的桥最省力，多用。
- ⭐ **verify 教学的最佳示范**：自己注释里 `err.name` 写成 TimeoutError，实跑是 AbortError → **没含糊带过，当场连查两次**挖出 `err.cause`/`signal.reason` 的真相 + 修正练习文件。把一次小失误变成"如何精确探查 err 形态"的活教材。这是 CLAUDE.md "verify before teaching" 的标准动作，继续保持。
- ✅ "协作式取消"这个易误解点用"没接信号线 abort 无效"提问命中，学生一次答对。
- ✅ 三个 demo 层层递进（用现成 signal → 自己接线 → 超时捷径），密度合适，没像 C.21 那样塞太满。
- 观察：C 域整体学生几乎全程顺畅（前端 Promise/fetch 底子），唯二反直觉点（all 不取消、协作式取消）都靠实验秒通。**前端转后端，异步这关他过得比预期轻松**。

### 06-04 自检（D.24 path）

- ✅ **固定开场动作生效**：先 `node -v`(v22.15.1 确认非 v16)+ 把今早已存在的两个 path 文件先实跑再讲,没有凭注释断言。
- ✅ **resolve 方向 miss 处理得当**：学生初答"左→右",没有直接否定,而是**用他自己看到的输出**(`/first` 被丢)反问"如果从左找第一个,该从 /first 开始,但结果是 /second?" + 跑 `node -e` 三连坐实右→左。让学生从证据自我修正,比直接纠正强。
- ⭐ **路径穿越是本次最佳教学点**：把刚学的 join/resolve 立刻接到真实安全场景,且用"绝对路径 0 个 `..` 绕过 includes 黑名单"的实验,把"白名单 > 黑名单"这条通用原则钉死。安全意识 + 即学即用,双收益。手法值得在 F(http)/NestJS 复用。
- ✅ Windows 盘符坑(`/a`→`C:\a`)提前埋伏笔(讲 resolve 时说"等下给你看 C: 哪来的"),最后在穿越实验里兑现,前后呼应。
- 观察：path 是纯工具模块、无 async 深水区,学生前端路径直觉让本节几乎降维,6 检查点 5 次一答对。节奏可保持。
- ⚠️ 提醒下次:D 域已过半,D.27 events 会引出 EventEmitter(NestJS 事件铺垫),密度回升,留意单节信息量。

### 06-04 自检（续：D.27 events，同场继续）

- ✅ **前端桥用到极致**：开场一句"这个你用了 6 年只是没人告诉你后端名字"(addEventListener / Vue $emit / removeEventListener),全程学生几乎零阻力,4 个理解检查全对。这种"你早会、只是没系统化"的迁移最高效。
- ✅ **每个反直觉点都用实验钉死**：emit 同步(夹在 emit 前后之间)、'error' 无监听器崩进程(退出码1)、匿名箭头 off 不掉(count 仍=1)、MaxListeners 警告——全部 Write+实跑,未凭记忆断言。
- ✅ **概念回扣密集**:emit 同步→D.23 Sync 冻结;'error' 崩→C.21 静默 vs 响亮失败;Promise 桥→C.17/C.22;泄漏→Vue beforeUnmount。学生每个回扣都接得住,说明前面地基扎实。
- ⚠️ **一天信息量很大**(D.24 全 + D.27 全,各含一个安全/崩溃重点)。学生扛住了(前端底子+实验驱动),但下次注意:若再连上 D.26 crypto,留意是否该拆到两次。
- 观察:学生答题越来越简洁准确(如"和EventEmitter一样"一句点破),理解到位,可适当加快。

### 06-04 自检（续：D.26 crypto + 可视化反馈）

- ⭐ **"用加密存密码"误区是黄金教学点**：学生开场答"加密+解密工具"(几乎人人都会犯的经典错),没有直接说"错",而是顺着他"保护密码"的对的直觉,用"库+钥匙一起泄露"和"登录根本不需要解密"两步把他引到哈希。纠正后他自己推出"加密泄露更严重",衔接极顺。**这种"你方向对、方法要换"的纠正方式,比直接否定有效得多**。
- ✅ **每个抽象点都落到攻击场景**：彩虹表、暴力破解、账户接管(Math.random 反推 token)——把"为什么"讲成"不这样会被怎么打",学生安全体感强,记得牢。
- ✅ **概念回扣 D.23 闭环漂亮**：scryptSync 冻结事件循环那题,学生答"用户排队",tutor 顺势放大到"整服务器装死+健康探针超时被重启",把 D.23 + D.26 焊在一起。
- 🎨 **学生主动提"多用可视化"**：已记入教学偏好 + 学生快照。本次做了第一个交互 HTML(`/visuals/`)+ 澄清"对话界面渲染 Markdown 不渲染 live HTML",确立"默认对话内文本/Unicode 图,需交互才出 HTML 文件"的两档策略。**以后事件循环/HTTP 生命周期/NestJS 管道等强流程概念默认配图**。
- ⚠️⚠️ **单场密度已达上限**：一天 D.24 + D.27 + D.26 三个完整主题,各含安全/崩溃重点。学生全程扛住且答题质量高,但这是上限,**别再加**;下次 D.25+D.28(轻)收尾即可,然后进 F 实战换节奏。

### 给我自己的提醒（下次执行）

- 教任何"具体行为"前，**先在学生 Node 版本上跑一次 demo**
- 给命令时同时给 **bash + PowerShell 双版本**
- 用术语前先确认是不是规范用语
- **说"新建文件 X，内容如下"时，默认我用 Write 帮忙建好**，除非要练打字
- **PowerShell 的 `$env:KEY=...` 会污染会话**，下次注意提醒学生清理
