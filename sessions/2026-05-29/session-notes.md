# Session Notes — 2026-05-29

## 概览
- **日期**：2026-05-29
- **时长**：约 1h（进行中，可能续）
- **形式**：对话式 + hands-on（每个概念都跑代码验证）
- **主题**：B 域 模块系统启动 —— **B.9 CommonJS** + **B.10 ESM** 核心
- **承接**：05-26 完成 A 域；本次为计划内"下次首选 B.9/B.10"

## 学生提问 / 回答（verbatim 记录）
1. Q（tutor）：import vs require 本质区别？
   - 学生答："import 是 ES Module 标准，require 是 CommonJS 标准。ES 是官方实现，commonJs 通过内部 export 出一个默认对象实现模块化"
   - 评估：分类正确（ESM=官方规范，CJS=Node 自创）。"默认对象"理解方向对，但需澄清 CJS 无"默认/具名"语言层面区分。
2. Q：require 写 if 里能跑吗？import 呢？
   - 学生答："不能跑，因为是静态解析"
   - 评估：**把两种情况合并了**（混淆点）。正确：require 能（运行时函数），静态 import 不能。学生把"静态解析"理由误用到了 require 上。
3. Q：静态 import 换来什么好处（前端打包术语）？
   - 学生答："tree shaking，因为这样才能确定模块依赖关系，把不用的模块排除" ✅ 正确
4. Q：CJS 导出 add 怎么写？
   - 学生答：`module.exports = function add(a,b){return a+b}` ✅ 正确（整体替换式 = CJS 版 default）
5. Q：用 ESM 重写 add / PI 导出？
   - 学生答：`export function add(a,b){...}; export const PI = 3.14159;` ✅ 完全正确（inline 具名导出）
6. Q：默认导入语法 vs 具名导入？
   - 学生答：`import lodash from 'lodash'` 然后 `lodash.xxx` ✅ 正确（也无意中引出 B.13 互操作伏笔）
7. Q：一个模块能否 default + 具名并存？一行如何导入？
   - 学生答：`import lodash, { map } from 'lodash'` ✅ 完全正确

## 概念讲解 + 教学法
- **静态 vs 动态**（本次核心）：用 require-in-if.cjs（成功）vs import-in-if.mjs（SyntaxError 且 `① 开始执行` 未打印）两个实验对照。**"连第一行都没打印"是本次最强的教学瞬间** —— 直观证明 compile 阶段先于 execution。
- **tree-shaking 为何依赖静态**：补充 CJS `require(变量)` 运行时不可知 → 无法可靠 shake。
- **CJS 导出**：module.exports（箱子）vs exports（便利贴）比喻；`exports = {}` 断链陷阱用 exports-trap.cjs 跑出空对象验证。
- **ESM 导出/导入**：math.mjs + use-math.mjs 跑出具名导入 + 命名空间导入；点出 `[Module: null prototype]`（只读 Module 对象）+ 名字静态契约。
- **四宫格速查表**（CJS vs ESM × 默认/具名）。
- **default + 具名混合导入**：modlib.mjs + use-modlib.mjs 验证。

## 知识缺口
- **（轻）require vs import 的"静态/动态"边界**：第 2 题暴露学生会把"静态解析"误套到 require 上。已用实验纠正，但建议下次开头快速回测一次。
- **CJS↔ESM 互操作（B.13）**：完全未学，本次仅埋伏笔（lodash 例子）。下段重点。

## 掌握的主题（置信度）
- B.9 CommonJS 导出语法（module.exports / exports / 断链陷阱）：**High**
- B.10 ESM 导出/导入（具名 + 默认 + 混合 + 命名空间）：**High**（前端老本行，降维打击）
- 静态 vs 动态 / tree-shaking 原理：**Medium-High**（理解到位，第 2 题有过短暂混淆）

## 代码产物
全部位于 `C:\project\NODE\exercises\B-modules\`：
- `require-in-if.cjs` / `import-in-if.mjs` —— 静态 vs 动态对照
- `math-named.cjs` / `exports-trap.cjs` / `use-math.cjs` —— CJS 导出 + 陷阱
- `math.mjs` / `use-math.mjs` —— ESM 具名导出/导入 + 命名空间
- `modlib.mjs` / `use-modlib.mjs` —— default + 具名混合导入

## 前端桥接（有效）
- ESM `export`/`import` ↔ Vue 六年经验：直接降维打击，default 导出用 `.vue` 的 `export default {...}` 类比一点就通。
- tree-shaking ↔ Vite 打包经验：学生立刻答对。

## 后续主题
1. **B.13 CJS ↔ ESM 互操作**（下段首选，lodash 伏笔已埋）
2. B.11 模块解析算法
3. B.12 package.json 深入（`type` / `main` / `exports` / `engines`）+ 建第一个正式 package
4. B.14 npm/pnpm/yarn；B.15 语义化版本

## 表现评估
- 7 题中 6 题一次答对，1 题（静态/动态边界）短暂混淆后经实验自我修正。
- hands-on 习惯依旧强，能从输出反推规则。
- ESM 部分明显快、轻松（前端底子）；CJS 的 exports 陷阱是新知识但接受顺畅。

## Tutor 自检
- ✅ 本次每个"具体行为"都先建文件 + 在 Node 22.15.1 实跑，未再犯 A.6 那次"让学生建文件却没帮建"的错。
- ✅ 用 Write 帮学生建好所有 demo 文件。
- 维持"一次只问一个问题"。
- 待办：下次开头可快速回测"require 能否放 if 里"以巩固第 2 题混淆点。

---

## 续：B.13 CJS ↔ ESM 互操作（同会话延续 ~0.5h）

### 学生提问 / 回答（verbatim）
8. Q：能否 `import { add, PI } from './math-named.cjs'`（具名导入 CJS 属性）？
   - 学生答："不能，因为需要执行了 math.named.cjs 后才能知道属性名称"
   - 评估：**逻辑推理无懈可击，但结论被实验推翻**。实跑结果：静态挂属性的 CJS 具名导入【成功】，动态挂属性的【失败】。学生不知道 Node 有 `cjs-module-lexer` 静态扫描器。
9. Q：`.cjs` 里 `require('./math.mjs')` 能否跑通？
   - 学生答："可以吧，我觉得现在肯定都会做兼容"
   - 评估：方向对（新 Node 确实支持），但不知道版本边界 + TLA 例外。实验修正：普通 ESM ✅，带 TLA 的 ESM ❌ ERR_REQUIRE_ASYNC_MODULE。
10. Q：require TLA-ESM 报错后的逃生通道？
    - 学生答："import('chalk')" ✅ 完全正确（动态 import）

### 概念讲解 + 实验
- **方向① ESM import CJS**：`cjs-module-lexer` 静态扫描"猜"具名导出。
  - `import-cjs-named.mjs` ← `math-named.cjs`（静态挂属性）→ 具名导入成功
  - `import-cjs-dynamic.mjs` ← `dynamic-cjs.cjs`（forEach 动态挂属性）→ `Named export 'foo' not found`
  - 铁律：默认导入整个包再解构最稳。
- **方向② CJS require ESM**：版本变迁活教材（呼应 CLAUDE.md"必须验证版本"）
  - `require-mjs.cjs` → 普通 ESM 成功（Node 22.12+/20.19+ 默认开启；老版本 ERR_REQUIRE_ESM）
  - `require-tla.cjs` ← `tla.mjs`（顶层 await）→ ERR_REQUIRE_ASYNC_MODULE（同步 require 等不了异步，物理性无解）
- **逃生通道 动态 import()**：`require-tla-fixed.cjs` 用 `await import()` 跑通；强调 default 在 `.default` 上、CJS/ESM 通用、可放任意位置。

### 新增代码产物（B-modules/）
- `import-cjs-named.mjs` / `dynamic-cjs.cjs` / `import-cjs-dynamic.mjs`
- `require-mjs.cjs` / `tla.mjs` / `require-tla.cjs` / `require-tla-fixed.cjs`

### 掌握的主题
- B.13 CJS↔ESM 互操作：**Medium-High**（两方向 + 逃生通道全覆盖，但 cjs-module-lexer/版本边界是全新信息，建议复习）

### 知识缺口更新
- **（中→进行中）B.13 互操作**：本次系统覆盖，从"完全未学"升级到 Medium-High。
- 学生对"Node 版本影响 API 行为"的意识本次首次被激活（require-ESM 三年前后相反）——值得后续强化。

### 表现
- 10 题中 7 题一次答对；2 题（具名导入 CJS、require ESM）直觉被实验修正，但推理过程都合理；逃生通道一击即中。
- 自我修正能力 + 从输出反推规则的能力持续在线。

### Tutor 自检（续）
- ✅ B.13 全程实跑验证，未靠记忆断言（require-ESM 的版本行为尤其危险，已实测确认）。
- ✅ 引用了 Node 官方 require(esm) 文档链接。

---

## 续：B.12 package.json + 建第一个正式 package（同会话延续 ~0.5h，切到 opus-4-8）

### 学生提问 / 回答（verbatim）
- 学生表态："基础字段列不完，你只要知道我会大部分基础的就好" → 跳过基础，直攻 type/main/exports/engines。
11. Q：普通 .js 文件 Node 怎么判定 ESM/CJS？
    - 学生答："判断 package.json 中的 type 字段，会规定模块化的标准" ✅ 正确
12. Q：main 字段给谁看的？
    - 学生答："给 nodejs 看的，是设置项目的入口文件" → 方向对但不精确。已纠正：main 是给【包的消费者按名导入】用的，不是给"跑脚本的人"。
13. Q：能封装内部文件、外人 import 报错的字段？
    - 学生答："exports" ✅ 正确

### 概念讲解 + 实验
- **建包**：`npm init -y` 建 `first-pkg/`（学生第一个正式 package）。
- **type**：before/after 实验。无 type 时跑含 export 的 .js → Node 22.15.1 自动探测重解析为 ESM + `MODULE_TYPELESS_PACKAGE_JSON` 警告（老 Node 会 SyntaxError，又一"版本会变"活教材）；加 `"type":"module"` 后警告消失。规则表（.mjs/.cjs 后缀 > type 字段）。
- **main**：`use-first-pkg.cjs` 用 `require('./first-pkg')`（给目录非文件）验证 Node 读 main → index.js，且复习 require(ESM)。
- **exports**：包自引用实验 `self-ref-test.js`。`import 'first-pkg'` ✅ vs `import 'first-pkg/secret.js'` ❌ `ERR_PACKAGE_PATH_NOT_EXPORTED`，证明封装。补充条件导出（import/require/types）= B.13 双模块工程解法。
- **engines**：声明 Node 版本要求，npm 校验。

### 新增代码产物
`exercises/B-modules/first-pkg/`：`package.json`（type+main+exports）、`index.js`、`secret.js`、`self-ref-test.js`；外加 `exercises/B-modules/use-first-pkg.cjs`。

### 掌握的主题
- B.12 package.json（type/main/exports/engines）：**Medium-High**

### 表现
- 13 题累计：10 题一次答对，3 题方向对但需精确化（均经实验/讲解修正）。
- 全程 hands-on，自建第一个 package，状态好。

### 待办（下次）
- B.11 模块解析算法（顺势讲 node_modules 查找、type 字段作用域边界）
- B.14 npm/pnpm/yarn；B.15 语义化版本（可合并一节）
- 仍待办：清理本地 Node 16.18.1（EOL）
