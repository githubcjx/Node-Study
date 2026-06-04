# Session Notes — 2026-06-04

## Session Overview
- **日期**：2026-06-04
- **形式**：学生"继续学习" → 接续 D 域,完成 **D.24 `path`**(跨平台路径处理)
- **主题**：D.24 path 全程(join / resolve / 脚本锚定 / 拆解 / ⭐ 路径穿越攻防)
- **节奏**：不记录时长(碎片化学习,2026-06-03 起取消时长跟踪)
- **课前固定动作**：✅ 先 `node -v` 确认 = **v22.15.1**(非 v16,新 API 可用);✅ 把今早(06-04 10:38-39)已存在的两个 path 文件先实跑验证

## 起点确认
- C 域全清(Phase 1 异步大关已过),D.23 `fs` 已完成。
- 发现 `D-builtins/` 里今早已建 `path-join.mjs` / `join-vs-resolve.mjs` 两文件,但 tracker 未记录、无 06-04 notes → 判定为 **D.24 刚开头未正式带过** → 本次从头系统过。

## 开场热身(D.23 回测)
- **问**:`if (existsSync(p)) readFile(p)` 有哪两宗罪?
- **学生答**:① existsSync 会阻塞;② 检查与读取之间文件可能被删 → 直接读 + try/catch。
- **评价**:✅ **两宗罪全答出**(Sync 阻塞 + TOCTOU 竞态)+ 修复方案正确(EAFP)。
- **tutor 补充**:catch 里按 `err.code === 'ENOENT'` 分流(操作型兜底 vs 其它往上抛),呼应 C.16/C.21。

## 概念讲解 + 教学手法
全程"**先跑代码再下结论**"(学生偏好 + CLAUDE.md verify 要求),所有输出均在 v22.15.1 实测。

1. **为什么有 path(前端桥)**:前端 URL/import 永远 `/`;但 Win 文件系统 `\`、Linux `/`。问"硬编码 `\` 部署到 Linux 会怎样" → 学生答"`\` 被当普通字符和文件名合在一起 + 与 `/` 不一致" ✅ 一次到位。
2. **`path.join`**:跟运行系统走 + 自动 normalize。理解检查"同代码 Win/Linux 各吐什么分隔符" → 学生"会根据系统自动调整" ✅。
3. **`join` vs `resolve`**:用 `join-vs-resolve.mjs` 实跑 + 额外 `node -e` 三连(`('a','b','c')`/`('a','/b','c')`/`('/a','b','/c')`)坐实**从右往左**。⭐ 揭 Windows 坑:`resolve('/a','b')` → `C:\a\b`,开头 `/` = 当前盘符根。
4. **脚本锚定 + 拆解**:新建 `path-decompose.mjs` 实跑。`import.meta.dirname` 锚定(呼应 A.5);dirname/basename/extname/parse;extname 三边界(`.tar.gz`→`.gz` / `.gitignore`→`''` / `Makefile`→`''`);上传校验须 `.toLowerCase()`。
5. ⭐ **Path Traversal 攻防(本节高潮)**:新建 `path-traversal.mjs` 实跑,`../../Windows/...` 逃出 uploads;safe() = resolve + `startsWith(base+sep)` 拦下;`path.relative` 等价写法。补"扩展名校验 ≠ 真校验(要看 magic bytes)"+ `basename` 削目录。最后 `node -e` 实证**绝对路径攻击(0 个 `..`)绕过 `includes('..')` 黑名单**,引出"白名单 > 黑名单"通用原则。

## 理解检查与学生表现
| 检查点 | 学生回答 | 结果 |
|---|---|---|
| D.23 两宗罪 | Sync 阻塞 + TOCTOU + try/catch | ✅ 全对 |
| join 跨平台 | "会根据系统自动调整分隔符" | ✅ |
| resolve 规则 | 初答"按参数顺序(左→右)找第一个绝对段" | ⚠️ **方向反**,用实测纠正为右→左 |
| resolve 预测 `('home','/var','log','app.log')` | `C:\var\log\app.log` + 完整右→左推理 | ✅ **纠正后立刻焊死** |
| extname('.env') | 空串,不通过校验 | ✅ |
| 黑名单 vs 白名单 | "完整路径对比更严谨,includes 仍可被钻" | ✅ 直觉对,tutor 用绝对路径绕过实证补硬 |

## 知识缺口
- **(已当场解决)`resolve` 扫描方向**:初判"左→右",实测 `('/first','/second','third')→C:\second\third` 打脸 → 纠正为**右→左、遇绝对即停**,后续预测题一次答对。**低严重度,偶尔回顾**。
- 无新增高/中severity 缺口。学生节奏稳、前端底子让 path 几乎降维。

## 掌握的主题(置信度)
- **D.24 `path`** — High。join/resolve 本质区别、右→左规则、Windows 盘符坑、脚本锚定、拆解 API、⭐ 路径穿越攻防 + 白名单原则,全部实测掌握。

## 代码产物(本次新增)
- `exercises/D-builtins/path-decompose.mjs`(tutor 建)— 脚本锚定 + dirname/basename/extname/parse + extname 边界 + 上传校验实战
- `exercises/D-builtins/path-traversal.mjs`(tutor 建)— 攻击逃逸 + safe() 两种防御写法
- 既有 `path-join.mjs` / `join-vs-resolve.mjs`(今早建,本次实跑验证 + 纳入教学)

## 前端→后端的桥
- ✅ **"前端永远用 `/`,但 OS 文件系统分隔符不同"** —— 直接命中,学生秒懂硬编码崩的原因。
- ✅ **A.1 三重信任模型("接收数据不可信")** —— 路径穿越正是其活例,学生认同度高。
- ✅ **C.21 操作型 vs 程序员错误** —— 越界 = 操作型,返 4xx 不崩服务器,自然衔接。

## 后续主题
- D 域剩:**D.27 `events`(EventEmitter,⭐ 重点,NestJS 事件铺垫)** / D.25 `os` / D.26 `crypto`(哈希/随机,密码加盐铺垫)/ D.28 `util`(部分已学)。
- D 域后即进 **F(原生 http 起最小服务)** + 第一个 `/projects/mini-server/`。

## 表现评估
- 6 个理解检查 5 个一次答对,唯一 miss(resolve 方向)实验一跑即纠正并立刻焊死。
- ⭐ 路径穿越的"白名单 > 黑名单"原则,学生先有直觉、再被实锤强化,后端安全意识又进一步。
- 前端 Promise/路径直觉让 path 这关过得很轻松,可保持当前节奏。

---

## 追加:D.27 `events`（EventEmitter，同场继续）

学生 D.24 完成后选择"继续",同场拿下 D.27。

### 教学路径（全程 Write + 实跑）
1. **前端桥切入**：开场点明"addEventListener / Vue $emit 就是 Node 版同一个东西",问"这个模式两个角色各干嘛" → 学生答"一个订阅、一个触发" ✅(观察者/发布订阅)。强调核心价值 = **解耦**。
2. **on/emit + ⭐ emit 同步**(`emitter-basic.mjs`)：输出顺序证明监听器夹在 `emit 前/后` 之间 → emit 同步按序跑完才返回。理解检查"同步监听器里耗时 2s 会怎样" → 学生"全体用户卡 2 秒" ✅(回扣 D.23 Sync)。
3. **⭐ 'error' 特殊待遇**(`emitter-error.mjs`，实测崩+退出码1)：普通事件没人听=静默,'error' 没人听=throw 崩进程。理解检查"为何特殊对待" → 学生"没捕捉到报错很危险,不知程序后续如何" ✅ → tutor 提炼"静默失败是噩梦,响亮地崩 > 偷偷地烂 + 强制函数"(回扣 C.21)。
4. **⚠️ 内存泄漏 + once/off**(`emitter-lifecycle.mjs`)：once 自动卸、off 须同引用(匿名箭头卸不掉,count 仍=1)、MaxListeners(10)警告。理解检查用 Vue 桥"mounted 加监听 / beforeUnmount 必须做什么、为何" → 学生"removeEventListener,否则一直占内存释放不掉,和 EventEmitter 一样" ✅。
5. **现代 Promise 桥 + NestJS 种子**(`emitter-promise.mjs`)：`events.once`→Promise(await 一个事件)+ signal(回扣 C.22);`events.on`→异步迭代器。埋 `@nestjs/event-emitter` / `@OnEvent` 种子。

### 学生表现（D.27）
| 检查点 | 回答 | 结果 |
|---|---|---|
| 两个角色 | 一个订阅、一个触发 | ✅ |
| emit 同步→耗时监听器 | 全体用户卡 2 秒 | ✅ 回扣 D.23 |
| 'error' 为何特殊 | 没捕捉很危险,不知后续如何 | ✅ tutor 补"静默 vs 响亮失败" |
| Vue 监听清理桥 | removeEventListener,否则占内存释放不掉,和 EventEmitter 一样 | ✅ 一句点破 |

### 掌握主题
- **D.27 `events`** — High。EventEmitter API、⭐ emit 同步、⭐ 'error' 崩进程、内存泄漏/MaxListeners、once/off、Promise 桥,全部实测掌握。

### 代码产物（D.27 新增）
- `emitter-basic.mjs` / `emitter-error.mjs` / `emitter-lifecycle.mjs` / `emitter-promise.mjs`（均 tutor 建 + 实跑）

### 前端→后端桥（D.27）
- ✅ addEventListener/$emit ↔ on/emit、removeEventListener ↔ off、Vue2 事件总线 ↔ EventEmitter——几乎零阻力。
- ✅ 概念回扣密集且全接住:emit 同步→D.23;'error' 崩→C.21;Promise 桥→C.17/C.22;泄漏→Vue beforeUnmount。

### 本场整体（D.24 + D.27）
- 一天两个完整主题,各含一个安全/崩溃重点(路径穿越 / 'error' 崩进程),信息量大但学生扛住。
- 答题越来越简洁精准,理解扎实,可适当加快。下次若连 D.26 crypto 注意单场密度。

---

## 追加:D.26 `crypto`（同场继续 + 可视化反馈）

学生连续"继续",同场再拿下 D.26（哈希/密码/随机）。中途提出"多用 HTML 可视化"的格式反馈。

### 可视化反馈处理
- 学生反馈:纯文字枯燥、阅读低效,希望多用可视化。→ 已记入 tracker 教学偏好 + 学生快照。
- 做了第一个交互 HTML(`visuals/2026-06-04-path-events.html`:resolve 单步动画 / emit 同步对照 / 'error' / 路径穿越),用 `Start-Process` 开浏览器。
- 学生追问"能否对话内直接显示 HTML"→ 诚实说明:此 CLI 界面渲染 Markdown、不渲染 live HTML(贴源码只会显示代码)。确立**两档策略**:①对话内文本/Unicode 图+表格(默认,大多数概念)②HTML 文件+浏览器(仅需交互/动画)。

### 教学路径（D.26，全程 Write+实跑+配图）
1. **场景切入**(健身后台用户注册存密码) + Socratic"你会怎么存密码"。
2. **⭐ 哈希 vs 加密**:学生答"加密+解密"(经典误区)→ 用"库+钥匙泄露=全还原"+"登录不需解密"纠正到哈希;理解检查"拖库后两种各拿到什么/哪个更严重"→ 学生"加密更严重,能拿到密文+钥匙还原" ✅。
3. **salt + 慢哈希**(`crypto-password.mjs` 实跑):plain SHA-256 确定性+快(10万次359ms);salt 破彩虹表(同密码不同hash)、scrypt 故意慢(75ms)破暴力破解;登录"重算比对不解密"。理解检查"登录接口用 scryptSync 100并发会怎样"→ 学生"用户排队" ✅ → tutor 放大到"整服务器冻结+探针超时重启"(回扣 D.23)。
4. **安全随机**(`crypto-random.mjs` 实跑):Math.random 可预测禁用 vs crypto randomBytes/UUID/Int。理解检查"重置 token 用 Math.random 的隐患"→ 学生"可预测,被攻击者利用" ✅ → tutor 补完整"账户接管"攻击链。
5. NestJS 铺垫:AuthService bcrypt/argon2 = 同套机制。

### 学生表现（D.26）
| 检查点 | 回答 | 结果 |
|---|---|---|
| 怎么存密码 | 加密+解密工具 | ⚠️ 经典误区 → 纠正为哈希 |
| 拖库后两种后果 | 加密更严重,能拿密文+钥匙还原 | ✅ |
| scryptSync 100并发 | 用户排队,一个个等 | ✅ tutor 放大到整服务器冻结 |
| Math.random 重置 token | 可预测,被攻击者利用 | ✅ |

### 掌握主题
- **D.26 `crypto`** — High。哈希vs加密、salt+慢哈希、登录校验、异步防阻塞、安全随机、账户接管攻击观,全部掌握;唯一误区(加密存密码)当场纠正并焊死。

### 代码产物（D.26）
- `crypto-password.mjs` / `crypto-random.mjs`（tutor 建+实跑）

### 本场最终盘点（06-04 全场:D.24 + D.27 + D.26）
- **一天三个完整主题**,各含安全/崩溃硬核点(路径穿越 / 'error'崩进程 / 密码哈希+账户接管)。
- 学生全程扛住、答题质量持续在线,前端底子 + 强 verify + 安全直觉让 D 域推进飞快。
- ⚠️ 但密度已达上限,**下次 D.25+D.28 轻量收尾 D 域,再进 F 换实战节奏**,勿再单场堆三个重主题。
- D 域进度:4/6(D.23/24/26/27 ✅,剩 D.25/D.28)。
