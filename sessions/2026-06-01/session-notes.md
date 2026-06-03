# Session Notes — 2026-06-01

## 概览
- **日期**：2026-06-01
- **时长**：约 1.5h
- **形式**：对话式 + hands-on（每个具体行为都跑代码验证）
- **主题**：B 域收官 —— **B.11 模块解析算法** + **B.14 包管理器对比** + **B.15 语义化版本/lock**
- **承接**：05-29 完成 B.9/B.10/B.13/B.12；本次按计划清掉 B 域剩余三个主题
- **成果**：**B 域（模块系统）全部完成**

## 开场回测（巩固 05-29 混淆点）
- Q：`require` 放 `if` 里能跑吗？
  - 学生答："可以跑，因为这是 commonjs，是运行时模块化标准" ✅ **完全焊死**，05-29 的混淆点已彻底消除。

## 学生提问 / 回答（verbatim 记录）

### B.11 模块解析算法
1. Q：`require('lodash')`（裸名）去哪找？
   - 学生答："去项目 node_modules 找，没有就往上层找，直到找到，还没有就去全局 node_modules" 
   - 评估：**前两步完全正确**（逐级上爬是灵魂）；**最后一步"全局"是经典误区**。
2. Q（Socratic）：全局装了 typescript，在没装的项目里 `require('typescript')` 能跑吗？
   - 学生答："能"
   - 评估：**误区命中**。实验 `require-global.cjs`（拿全局 webpack 当小白鼠）→ `MODULE_NOT_FOUND` 打脸。
   - 纠正核心：**PATH（找命令/bin）≠ Node 模块解析（爬 node_modules，不含全局）**。`tsc` 能跑靠 PATH 里的 bin 软链。
3. Q：`claude-code` 能跑靠哪套机制？别人 `require('@anthropic-ai/claude-code')` 会怎样？
   - 学生答："会报 MODULE_NOT_FOUND，必须项目内自己安装" ✅ 正确（PATH 机制学生默认接受）。
4. Q：`require('./utils')` 没写后缀能找到 `utils.cjs` 吗？Node 做了什么补全？
   - 学生答："应该能，没写后缀 node 默认补 .js/.cjs/.mjs 去试"
   - 评估：**方向对（确实补后缀），但具体名单猜错**。实验 `probe.cjs` 修正：
     - `require.extensions` = **`.js / .json / .node`**（顺序固定）
     - **`.cjs` 和 `.mjs` 根本不自动补**（实验 3、4 MODULE_NOT_FOUND）→ 反直觉点
5. Q：ESM `import u from './utils'`（无后缀，utils.js 存在）成功还是报错？
   - 学生答："成功，node 会补 .js"
   - 评估：**掉坑 —— 把 CJS 规则套到 ESM**。实验 `esm-noext.mjs` → `ERR_MODULE_NOT_FOUND` + "Did you mean ./utils.js?"。
   - 纠正核心：**ESM 后缀必写全、不找 index**（合规浏览器语义 + 解析快）。
6. Q（代码审查）：`import config from './config/index'` 在 type:module 项目报错，几处违规？怎么改？
   - 学生答：`'./config/index.js'` ✅ **一击命中两处违规**（无后缀 + ESM 不自动找 index）。

### B.14 包管理器对比
7. Q：pnpm 和 npm 在 node_modules 组织上最大区别？为什么省空间快？
   - 学生答："pnpm 提供快捷方式定位到磁盘一个位置，相同依赖复用同一份，省空间" ✅ **直觉抓住精髓**（全局 store + 硬链接）。
8. ⭐ **学生主动好问题**：pnpm 装相同依赖但不同版本，如何组织结构？
   - tutor 答 + 实验：`pnpm-demo/` 装 express → `node_modules/.pnpm/<名>@<版本>/` 平铺，**一个版本一个坑**。
   - **实验出现活例子**：`content-type@1.0.5` 和 `content-type@2.0.0` 同时共存！顶层只有 `express`（直接声明的）。
9. Q：为什么 npm 拍平结构能 require 到没声明的包（幽灵依赖）？
   - 学生答："拍平后其他依赖都在顶层 node_modules，所以能引用没声明的包" ✅ 正确（接上 B.11 逐级爬）。

### B.15 语义化版本
10. Q：`^` 和 `~` 分别什么意思？
    - 学生答："^ 可升级到 4.x.x；~ 我感觉是可升级最后一个版本号 4.17.x" ✅ **两个都答对**（仅 ~ 略迟疑）。
11. Q：完全锁死版本怎么写？
    - 学生答："去掉符号，直接锁定当前版本" ✅ 正确。
12. ⭐ **学生主动好问题**：提交代码时 package.json 和 package-lock.json 都要提交吗？
    - tutor 答：都要；node_modules 不提交；应用 vs 开源库 lock 的区别。

## 概念讲解 + 实验
- **B.11 三类 specifier**：裸名（爬 node_modules，**不含全局**）/ 相对（相对当前文件）/ 绝对。
  - `require-global.cjs`：全局 webpack 在无依赖目录 require → MODULE_NOT_FOUND（PATH ≠ 模块解析）。
  - `probe.cjs`：require 自动补后缀名单 = `.js/.json/.node`，`.cjs/.mjs` **不补**；`require.extensions` 实证。
  - `esm-noext.mjs` vs `esm-withext.mjs`：ESM 不补后缀、报 ERR_MODULE_NOT_FOUND（含 "Did you mean" 提示）。
  - **核心对比表**：CJS 宽松（补后缀 + 找 index）vs ESM 严格（必写全、不找 index）。
- **B.14**：
  - pnpm 两板斧：①全局 store + 硬链接（省空间快）②符号链接严格结构（杜绝幽灵依赖）。
  - 幽灵依赖（phantom dependency）= npm/yarn 拍平 hoist 导致能 require 未声明包 → 间接依赖变更时突然崩。
  - `pnpm-demo/` 实跑 express：`.pnpm/` 平铺 + 多版本共存 + 顶层只暴露直接依赖。
  - 选型：pnpm 首选（学生已在用）；一仓库一种 + 提交对应 lock。
- **B.15**：
  - semver = MAJOR.MINOR.PATCH（破坏性/新功能/修 bug）。
  - `^4.18.2` = `>=4.18.2 <5.0.0`；`~4.17.21` = `>=4.17.21 <4.18.0`；裸版本号 = 精确锁定。
  - 💣 0.x 坑：`^0.2.3` 只允许 `<0.3.0`。
  - lock 文件：记录整棵树精确版本 + hash → 复现一致；CI 用 `npm ci`/`--frozen-lockfile`。
  - git：提交 package.json + lock，**不提交 node_modules**；应用必交 lock，库交 lock 但对下游无效。

## 知识缺口
- （轻）**CJS 自动补后缀名单的反直觉**：学生原以为补 .cjs/.mjs。已实验纠正，建议偶尔回顾。
- （轻→已纠正）**把 CJS 解析规则套到 ESM**：第 5 题暴露，已用实验打脸纠正。这是 CJS→ESM 头号坑，后续 NestJS/TS 项目会再遇。
- **TS + ESM 后缀地狱**：本次仅打预防针（编译成 ESM 后必须 .js），未深入。等真实项目/NestJS 时补。

## 掌握的主题（置信度）
- B.11 模块解析算法（三类 specifier + 逐级爬 + CJS/ESM 后缀差异）：**High**
- B.14 包管理器对比（pnpm 机制 + 幽灵依赖）：**High**（学生本就用 pnpm，理解透彻）
- B.15 语义化版本 + lock 文件：**High**（前端经验重叠 + 主动追问到位）

## 代码产物（新增，全部位于 `exercises/B-modules/resolve-test/` 与 `pnpm-demo/`）
- `resolve-test/require-global.cjs` —— 全局包 require 不到（PATH ≠ 模块解析）
- `resolve-test/probe.cjs` + thing.js / data.json / only-cjs.cjs / only-mjs.mjs —— require 自动补后缀名单
- `resolve-test/esm-noext.mjs` / `esm-withext.mjs` / utils.js —— ESM 后缀必写全
- `pnpm-demo/`（pnpm init + express）—— 真实 .pnpm 结构 + 多版本共存活例子

## 前端桥接（有效）
- pnpm 省空间机制 ↔ 学生日常使用经验：一点就通，且能主动追问多版本场景。
- semver ^/~ ↔ 前端 package.json 经验：直接答对。
- ESM 后缀必写全 ↔ 浏览器 import 是 HTTP 请求（不能挨个猜后缀）：用浏览器语义解释 ESM 严格性，学生接受。

## 后续主题（进入 C 域）
- B 域全清，下段进 **Phase 1 重点：C 异步编程**
  - C.16 回调 / error-first 模式
  - C.17 Promise（Node 特定模式）
  - C.18 async/await 陷阱（忘 await、串行 vs 并行）⭐ 学生最该练
  - C.19 Promise.all / allSettled / race / any
  - C.20 util.promisify
  - C.21 异步错误处理（unhandledRejection）
  - C.22 AbortController

## 表现评估
- 12 个互动点：8 个一次答对，2 个直觉被实验修正（CJS 后缀名单、ESM 套 CJS 规则），2 个**主动提出的好问题**（多版本、lock 提交）。
- ⭐ 本次亮点：**学生开始主动追问"机制原理"**（pnpm 多版本如何组织），这是后端工程师思维的萌芽，值得强化鼓励。
- hands-on + 从输出反推规则的习惯持续在线。

## Tutor 自检
- ✅ 全程"具体行为先跑代码再讲"，require 后缀名单、ESM 不补后缀、pnpm 多版本都实测，未靠记忆断言。
- ✅ `require.extensions`、全局包 require 失败、pnpm content-type 双版本都是实测实证。
- ✅ 维持"一次只问一个问题"。
- ✅ 学生主动提问时没有打断教学节奏，先答透再回到原问题。
- 待办：下次开头可顺带回顾"CJS 补 .js/.json/.node、ESM 全不补"这条易混点。
- 仍待办（跨会话）：清理本地 Node 16.18.1（EOL）。
