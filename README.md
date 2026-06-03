# Node.js / NestJS 学习仓库

> 一名 6 年前端（Vue / TypeScript）工程师转型后端的学习记录 —— 在 [Claude Code](https://claude.com/claude-code) 的**引导式教学**下，系统地把 Node.js 运行时与 NestJS 框架啃下来。

---

## 📖 这是什么

这是一个 **引导式学习（Guided Learning）** 的实践仓库，完整记录了从「会 JavaScript / TypeScript」走向「能用 NestJS 构建生产级后端 API」的学习历程。

它有几个特点：

- 🧑‍🏫 **AI 导师引导**：`CLAUDE.md` 把 Claude Code 配置成一位耐心的 Node.js / NestJS 私教，用「先问你已知什么 → 解释 → 检验理解 → 动手实验」的苏格拉底式方法教学。
- 🌉 **从前端经验出发**：每个后端概念都尽量与 Vue / TypeScript 已有知识做桥接（例如「NestJS 的依赖注入 ≈ Vue 的 provide/inject」）。
- 🧪 **实验驱动，拒绝臆断**：所有「具体行为」都先跑代码验证、再下结论。仓库里很多文件就是为了**亲眼看到**某个反直觉现象而写的（如「同步读文件冻结整个事件循环」）。
- 🧾 **完整留痕**：进度总表 + 每日笔记，可追溯每个知识点是何时、用什么方式掌握的。

---

## 📂 仓库结构

```
.
├── CLAUDE.md                         # 导师配置：把 Claude Code 变成 Node/Nest 教练
├── progress/
│   └── node-study-tracker.md         # ⭐ 进度总表（唯一事实来源）
├── sessions/
│   └── YYYY-MM-DD/session-notes.md   # 每日学习笔记（提问、误区、掌握情况）
└── exercises/                        # 按知识域分类的可运行练习代码
    ├── A-runtime/   (16)             # 运行时：事件循环、process、全局对象、Buffer…
    ├── B-modules/   (32)             # 模块系统：CJS/ESM、模块解析、包管理器、semver…
    ├── C-async/     (14)             # 异步编程：Promise 四兄弟、async/await、AbortController…
    └── D-builtins/  (5)              # 内置模块：fs（同步阻塞、编码、TOCTOU）…
```

---

## 🧭 当前进度

**Phase 1（Node.js 基础）进行中** —— A / B / C 域全部完成 + D.23 `fs`。

完整进度、已掌握要点、知识缺口、学习路线见 👉 [`progress/node-study-tracker.md`](progress/node-study-tracker.md)。

---

## 🛠️ 环境要求

- **Node.js ≥ 20**（推荐 LTS；本仓库基于 **v22.15.1** 编写验证）。
  - ⚠️ 部分练习依赖较新特性（`AbortSignal.timeout`、`require(ESM)`、`import.meta.dirname` 等），用 Node 16 会失败 —— 这本身就是仓库里「Node 版本会变，必须实测」的活教材。
- **pnpm**（可选）—— 个别练习（如 `exercises/B-modules/pnpm-demo/`）用它演示。

---

## 🚀 如果你想用这个仓库

### 方式一 · 作为学习者，跟着跑代码

```bash
# 1. 克隆
git clone https://github.com/githubcjx/Node-Study.git
cd Node-Study

# 2. 确认 Node 版本（建议 v20+，最好 v22 LTS）
node -v

# 3. 直接运行任意练习 —— 每个文件都能独立运行
node exercises/C-async/sequential-vs-parallel.mjs   # 串行 vs 并行 计时
node exercises/D-builtins/sync-blocks-all.mjs       # 同步读冻结事件循环（心跳对比）
```

然后对照 [进度总表](progress/node-study-tracker.md) 和 [每日笔记](sessions/)，理解每段代码想验证什么。

> 个别练习需要额外准备：
> - `exercises/B-modules/pnpm-demo/` 需先 `pnpm install` 还原依赖。
> - `exercises/B-modules/resolve-test/require-global.cjs` **故意**演示「找不到全局包」的报错 —— 报错就是预期结果。

### 方式二 · 作为「AI 引导式学习」模板，开始你自己的学习

这个仓库真正的灵魂是 [`CLAUDE.md`](CLAUDE.md) —— 它把 Claude Code 变成一位会提问、会纠错、会记笔记的私教。你可以：

1. **Fork** 本仓库，清空 `exercises/`、`sessions/`、`progress/` 里我的记录。
2. 编辑 `CLAUDE.md` 里的「学生背景 / 学习目标」，换成**你自己**的情况。
3. 在仓库目录下打开 Claude Code，对它说「继续」或直接提问，它就会按引导式教学法陪你学，并自动更新进度与笔记。

---

## ⚠️ 说明

- 这是 **个人学习记录**，不是权威教程。笔记保留了学习当下的理解（包括一些被后续实验纠正的偏差）—— 这正是真实学习过程的样子。
- 文档与注释以**中文**为主。
- `.env` 等敏感文件已通过 `.gitignore` 排除，仓库内**不含任何真实密钥**（遵循「提交配方 `.env.example`，不提交成品 `.env`」）。

---

*🤖 本仓库的学习与记录在 Claude Code 协助下完成。*
