# Session Notes — 2026-06-03

## 会话概览
- **日期**：2026-06-03
- **形式**：对话式 + hands-on 实测（全程跑代码验证）
- **内容密度**：单次三主题 C.19 + C.20 + C.21（含热身回测）—— 偏多，下次单节为宜（内容节奏笔记，非时长）
- **主题**：
  - C.18 尾巴（忘 await 陷阱）回测
  - **C.19 Promise 四兄弟**（all / allSettled / race / any）
  - **C.20 `util.promisify`**（手写包装 → 自动转换）
  - **C.21 异步错误处理**（unhandledRejection 崩进程 / 全局兜底 / let-it-crash / 操作型 vs 程序员错误 / 退出码回炉）
- **Node 版本**：开场 active 又停在 **v16.18.1**（学生当场 `nvm use 22.15.1` 切回）

---

## 学生提问 / 互动（verbatim 关键处）
1. 热身金句回测（两个 slow(1000) 两行 await 多久）→ 学生秒答 **"1秒"** ✅
2. 忘 await，`result` 打印什么 → 学生答 **"Promise Fulfilled"**（方向对：是 Promise；细节错：实为 **pending**）
3. 忘 await 的权限判断走哪个分支 → 学生答 **"删除，因为 Promise 是 truthy"** ✅ 完全正确
4. `Promise.all` 是什么 → 学生答 **"接收多个 Promise，全成功返回数组，一个失败立即失败"** ✅ 准确
5. all 失败后，其他任务会被取消吗 → 学生答 **"会被取消"** ❌（重要误区，实验纠正）
6. 仪表盘场景 all 合适吗 → 学生答 **"不适合，哪个成功返回哪个"** ✅（自己推出 allSettled 需求）
7. 扣库存+扣余额用 all 还是 allSettled → 学生答 **"all"** ✅（缺一不可）
8. race 何时结束 → 学生答 **"只看第一个完成的"** ✅
9. any 全失败会怎样 / 适合什么 → 学生答 **"reject，适合竞技生存，第一名活着就赢"** ✅（比喻精准）
10. 主备数据库怎么搭 → 学生答 **"race 超时 + any 切备库"** ✅（积木思路正确）

---

## 概念讲解 & 教学手法
- **热身回测**：用"创建即启动"金句串起忘 await 三大危害（NaN / 越权放行 / 静默吞错），实测 `Promise { <pending> }` + `[object Promise]1`
- **C.19 核心实验**：
  - `all-no-cancel.mjs`：证明 all reject **不取消**其他任务（A/C 仍跑满 2000ms）—— 纠正学生误区
  - `all-vs-allsettled.mjs`（已存在）：对比 fail-fast vs 全收集输出
  - `race-any-combo.mjs`：race 超时 + any 主备兜底组合，两场景实跑
- **四兄弟总表**：等所有人(all/allSettled) vs 看第一个(race/any)
- **伏笔**：Promise 无取消机制 → C.22 AbortController

---

## 知识缺口
### 已纠正
- ❌→✅ **"all reject 会取消其他任务"**：经典误区，`all-no-cancel.mjs` 实测纠正（Promise 无取消机制，任务由 libuv 跑，all 只是裁判）
- ⚠️ **pending vs fulfilled 用词**：忘 await 的 Promise 当下是 pending，学生说成 fulfilled。概念核心（是 Promise 非值）已对，状态细节已纠正

### 新增/保留（Low）
- **any 的"优先"语义**：any = 谁先成功用谁，**不等于严格优先主库**；严格优先要顺序 try/catch。已点破，属进阶细节
- **race 失败陷阱**：第一个完成的若是失败，race 也 reject（已讲，需偶尔回顾）

---

## 掌握情况评估
- **C.19 四兄弟**：High。四个语义 + 选型 + race/any 组合全部预测/选型正确
- **忘 await 陷阱**：High。三大危害 + truthy 原理理解透彻
- 学生前端 Promise 底子深，all/allSettled/race/any 几乎降维；唯一卡点是"all 不取消"这个 Node 视角的反直觉点 —— 实验一跑就通

## 教学亮点 / 自检
- ✅ 全程"先跑代码再下结论"，"all 不取消"误区靠实验当场打脸纠正，效果好
- ✅ 让学生从仪表盘场景**自己推出** allSettled 的需求，再给名字 —— Socratic 到位
- ⚠️ 开场 node 又是 v16（第二次），已让学生切回。**下次开场第一件事仍要 node -v**
- ⚠️ bash 里 Windows 反斜杠路径被吃（`C:\...\x.mjs` 变 mangled）→ 改用正斜杠相对路径 `exercises/...`，下次直接用正斜杠

---

## C.20 `util.promisify`（同日续）

### 互动
- 让学生**先手写** `loadConfigAsync`：第一版只写了 `new Promise((res,rej)=>{res()})` 骨架（结构对、内容空）
- 三个引导小问后，学生写出 `loadConfig(path,(err,data)=>{ if(err) rej() else res(data) })` ✅（仅 `rej()` 漏传 err，已纠正为 `rej(err)`）
- 揭示：这套机械套路就是 `promisify(loadConfig)` 一行的本质
- comprehension：怪函数 `(data, error)` 顺序能否 promisify → 学生答 **"不能，回调要在最后、error 要第一"** ✅（结论对；精确化：本例回调位置没错，错在 err/data 顺序反了）

### 概念
- **手写包装**：`return new Promise((res,rej)=>{ oldFn(args,(err,data)=>err?rej(err):res(data)) })`
- **promisify 两条前提**：①回调在最后一位 ②签名 `(err, result)`，err 第一
- 现代现实：核心模块多自带 promises 版（fs/dns/timers），优先用官方；promisify 主要救老第三方库
- this 陷阱：promisify 对象方法要 `.bind(obj)`
- 后门：`util.promisify.custom`（库作者用）
- 文件：`promisify-demo.mjs`（手写版 vs promisify 版输出完全一致 + 失败路径 catch 到 err）

---

## C.21 异步错误处理（同日续）⭐ 重头戏

### 互动
- 没人处理的 rejection 会怎样 → 学生答 **"会打印，进程正常退出，没影响"** ❌（重要误区）
  - `unhandled-rejection.mjs` 实测打脸：同步 log 打印了，但**进程崩溃、退出码 1**、定时器③ 没触发
- Node 有没有全局兜底入口 → 学生答 **"肯定有"** ✅（对 process 直觉准）
- 退出码学生**主动说忘了 → 当场回炉**（见下）
- 操作型 vs 程序员错误分类题 → 学生答 **"1 操作型 / 2 程序员"** ✅ 全对

### 概念
- ⚠️⚠️ **版本敏感**：Node 15+ 默认 `--unhandled-rejections=throw`，漏网 rejection → **崩进程**（15 前只 warning）。又一"版本会变"实例
- **全局兜底**：`process.on('unhandledRejection')` / `process.on('uncaughtException')`
  - ⚠️ 是"留遗言"不是"续命"！uncaughtException 后进程状态未定义/可能损坏，续跑 → 内存泄漏/数据错乱
  - ✅ 正确：记日志 → 优雅关闭 → 非 0 退出 → 进程管理器重启干净实例（**let it crash**）
  - 来源：[Node process docs — uncaughtException 警告](https://nodejs.org/api/process.html#warning-using-uncaughtexception-correctly)
- **操作型 vs 程序员错误**（思想核心）：
  - 操作型（网络断/文件不存在/输入非法/订单查不到）→ 优雅处理 + 恢复（返回 4xx/5xx，**服务器不崩**）
  - 程序员（undefined.foo/忘 await）→ 修代码；运行时只能崩溃重启
  - 心法：**好后端绝大多数"错误"是操作型，都该优雅处理、永不崩服务器**
- 文件：`unhandled-rejection.mjs`（崩溃实证）+ `global-safety-net.mjs`（兜底 + exitCode=1）

### ⭐ 退出码回炉（学生主动说忘了 → 重讲，A.6 遗留）
- 退出码 = 进程退出时给"启动者"的整数信号：**0=成功，非0=失败**（Unix 全宇宙统一，非 Node 特有）
- Node 自动：正常跑完→0，崩→1
- `$?`（bash）/ `$LASTEXITCODE`（PS）读上条退出码
- 用途：命令串联 `A && B`、CI 红绿灯、PM2/K8s 靠非0退出判定崩溃→重启
- 设置：`process.exit(1)`（立刻拔电源，危险）vs `process.exitCode=1`（优雅，推荐）
- 💡 **澄清重大混淆**：学生以为"退出码0=成功=服务一直运行"。纠正：**退出码只在进程退出那刻存在，运行中的进程没有退出码**。两类程序：①跑完即退的脚本（demo/迁移/CLI）②常驻服务（HTTP server，正常不退出、运行中无退出码）。小测"运行中服务器退出码是多少"→ 学生选 **C 还没有退出码** ✅ 焊死

---

## C.22 AbortController（同日续）🏁 C 域收官

### 互动
- 前端是否用过 fetch + signal → 学生答 **"用过但少，记得通过一个对象的 abort 方法取消"** ✅（印象准，直接迁移）
- 操作不接受 signal 时 abort 有效吗 → 学生答 **"不会，遥控器需要有信号才行"** ✅（协作式取消本质一次答对）
- 慢查询 + 客户端断开场景 → 学生答 **"没用就继续查到完；用了客户端断开就停查询省资源"** ✅（C 域主线闭环）

### 概念
- 三件套（遥控器比喻）：controller / signal / abort(reason)；被取消抛 AbortError（code ABORT_ERR）
- ⭐ **协作式取消**：abort 只发通知，操作须主动接信号线（addEventListener('abort')）才停；没接线无效。与 SIGKILL 两个世界
- 自定义可取消函数：监听 abort 事件 + **清理资源**（clearInterval）+ reject(signal.reason) + 入口查 signal.aborted
- 现代捷径：`AbortSignal.timeout(ms)`（替代 C.19 手写 race 超时）/ `AbortSignal.any([...])`
- 后端价值：超时 / 客户端断开停下游（req.signal 串到 DB）/ 作废过期请求；NestJS 可注入 signal
- 文件：`abort-basic.mjs` / `abort-custom.mjs` / `abort-timeout.mjs`

### ⭐ verify 经典案例（实测打脸 tutor 假设）
- tutor 在 abort-timeout.mjs 注释写 `err.name` 是 TimeoutError → 实跑发现是 **AbortError**
- 当场连查两次：① `AbortSignal.timeout` 的 `signal.reason` = **TimeoutError** DOMException(code 23) ② `delay()` 抛的 `err.name` 永远 **AbortError**，真因在 **`err.cause.name`=TimeoutError**
- 修正了练习文件注释。教训：涉及具体 err 形态先实测，别凭印象写注释
- 后端用法：靠 `err.cause`/`signal.reason` 区分"超时"vs"手动取消"，决定要不要报警

### 🎉 里程碑
- **C 域全清（C.16-22）= Phase 1 异步大关通过**。前端转后端最硬一关拿下。

---

## D.23 `fs` 文件系统（同日续）—— D 域开篇

### 互动
- 为什么 readFileSync 危险 / 何时可接受 → 学生答 **"文件大会阻塞后续、用户久等以为卡死；只读文件功能可用（想不出其他）"**
  - 部分对（阻塞），但**漏了关键**：在服务器里卡的是**所有并发用户**不止自己。tutor 升级 + `sync-blocks-all.mjs` 实测（心跳 0 vs 63）。可接受场景修正为：①启动/初始化 ②CLI 脚本（无并发）
- 健身后台 50 用户场景，某接口 readFileSync 800ms，其余 49 人如何 → 学生答 **"会卡住无法操作，等读完"** ✅
- writeFile 两次结果 → 学生答 **"只剩第二行，直接覆盖"** ✅
- existsSync 先检查再读有什么问题 → 学生答 **"existsSync 同步阻塞；检查和读之间文件可能被删导致失败"** ✅✅（两宗罪全中，第二条即 TOCTOU）

### 概念
- ⭐⭐ 同步阻塞冻结**整个事件循环** → 卡所有用户（兑现 C.18）；Sync 仅启动期/CLI 可用
- 读+编码（A.5 复习）：无编码→Buffer / utf-8→string；字节≠字符
- 写：writeFile 覆盖(flag 'w') / appendFile/flag 'a' 追加 / 'wx' 已存在报错
- 目录：mkdir recursive 幂等 / readdir withFileTypes / rm recursive force
- stat：isFile/isDirectory/size/mtime
- ⭐ TOCTOU 反模式 → EAFP "先斩后奏"：直接 readFile + catch ENOENT（呼应 C.16/C.21）
- 文件：`D-builtins/` 5 个 demo（sync-blocks-all / read-encoding / write-vs-append / dirs-and-stat / toctou-pattern）

### ⚠️ tutor 自检（重要）
- **误发了一个多余的 `ToolSearch(select:Read)` 调用**泄漏到对话里，学生当场质疑"为什么自问自答"。Read 本是现成工具，根本不需要 ToolSearch。**已坦诚承认是失误，非故意**。教训：发工具调用前确认该工具是否已可用，别发无意义调用污染对话。
- ✅ 其余全程"先跑代码再下结论"，sync-blocks-all 心跳 0 vs 63 的对比极有冲击力（第一版文件太小 18ms 看不出，加大到 ×40 才震撼 —— 记得 demo 要把效果做明显）。

### 学生状态
- D.23 几乎全程顺畅，TOCTOU 这种隐蔽陷阱能自己说出"检查和读之间文件可能被删"，后端并发意识在长。前端底子 + 前面 C 域积累，D 域预计轻松。
