# FDE 洞察站 · 视觉设计标准 (Design Standard)

> **这是单一可信源（single source of truth）。** 任何 insight / opensource HTML 动手之前先读本文；要演进标准 = **改本文**（再让两份 enforcer —— 根 `CLAUDE.md` 与 `.cursor/rules/insight-visual.mdc` —— 继续指向这里）。
>
> **参考实现（gold standard，建页时对照这两页）**
> - `insights/cross/2026-06_loop-engineering-coding-agent.html` —— 五个 bespoke 视觉块（双态对照 / 嵌套层级 / 循环引擎 / 流水线 / 递进卡）
> - `insights/cross/2026-06_claude-code-artifacts.html` —— 六个 bespoke 视觉块（终端→页面 / 同名对比 / 发布流水线 / 约束笼 / 模式卡 / AND 门槛）
>
> 初版：2026-06-21 · 维护者：改本文即改标准。

---

## 0. 一句话标准

**四个板块的新文章默认做成可一键听读的交互网页，结构由内容决定。** 事件洞察先讲背景，再讲可核实的事实与争议，最后展开作者判断。读者应当能不点按钮就读到主线。连续长卷、就地操作的证据图、可选导览都可采用；适合逐步推演时，再参考[Revolut 分幕样例](../readings/2026-11_product-bets-distribution-ai-organization.html)。下述切幕规则适用于分幕作品，连续阅读页用音轨驱动对应段落和图内状态。

**让图形承担讲解。** 遇到流动、分支、时序、空间或证据对照，优先做可操作的动画 SVG / Three.js：让读者拖动时间、切换条件或放大局部，看见对象怎样移动、在哪里停下、哪项比较仍然成立。先画有意义的起点和终点，再删掉正文里重复描述动作的话。只换文案、整图淡入或绕模型转一圈，不算把逻辑画出来。同一指标沿用同一把尺；放大时刻度随之变化，换单位时换图例。键盘、触屏和减少动态模式都能抵达同一结论。静音验收：不读解释，能否看懂变化并做出下一步判断？

按表达任务选工具：构图参考可用 Seedream，运动插画可用 Seedance，需要一致的空间结构、多角度模型或精确运镜时可用 Blender 建模、预演与渲染，需要读者实时改变视角或条件可用 Three.js。氛围插画默认静音自动循环，不单设播放按钮；系统要求减少动态时显示静帧。生成素材就近标明为插画或示意；数据和结论须回到可核实的原始出处。

- 每幕回答一个问题。比例用点阵，等待用闸门，耗时用同尺度时间轴；读者改变条件，图和结论一起变。必要的标签、证据边界和出处贴在图旁，不在下方附长文，也不嵌视频代替页面。
- 中文旁白由读者主动开启，播放与暂停控件在阅读滚动中保持可见。点击证据、改变比较条件、旋转模型、滚动或切幕均不打断声音；读者可随时主动暂停、原位续播。
- **旁白须能独立听懂。** 开头点名要讲的产品或问题，用一句话解释它能帮谁做什么，再引入示例。每幕先说对象和目的，再讲动作与结果。验收时遮住画面听一遍：听众能否说出「在讲什么、为什么举这个例子、最后知道了什么」？
- **每幕内部也要演。** 为关键旁白短句标出音频切点，写明此刻哪个对象移动、哪项比较出现、揭示哪个结果。动画读取音轨当前播放位置；暂停冻结、跳转重算，减少动态时直接呈现对应状态。只做转场、换字幕或循环装饰不算完成。参考[客服实验阅读页](../readings/2026-12_unhobbling-agent-harnesses.html)。
- 所有合成语音（含试听、成片和返修）只用[豆包 TTS](../ARK_DOCS/doubao-tts/skill.md)。验收需同时核对实际合成来源和页面播放；豆包不可用时不切换其他引擎。
- **先给原文选镜头，再画动作。** 每幕写明原文中的对象、前后状态和对应证据（具体图、表格行列或章节）。讲实现就交代谁读谁写、何处保持不变；讲数字就同时说明单位、分母、基线和限制；作者判断不得演成实测。不预设每篇三幕，不按题目关键词挑通用动画。静音检查读者是否能看出差别，再用旁白检查讲到哪一步就演到哪一步。
- 旧文有声版保留原网址。每页 `#spoken-edition` 保存逐拍原文定位、讲稿、豆包音色、MP3 哈希和字词切点；`_assets/source-film.js` 根据音频驱动原图分步显现，`_assets/source-stage.js` 绘制分镜指定的对照、测量与过程。源证据不匹配时提示回查正文，不用近似图兜底。音轨在 `_assets/media/spoken/`。修改文案必须重新配音、校时；每拍可直达 `?view=text` 下的实际证据。
- 新页验收：浏览器里一次连续播过所有切幕点，检查操作后续播、键盘、手机、亮暗主题、减少动态效果、来源链接和 manifest 元数据。§2、§3 和 §8 的长文模板、正文目录及页尾清单仅用于维护旧图文页；其余通用规范仍适用。

**杂志级视觉，不是文字堆。** 每篇长洞察必须自带 **≥3 个 bespoke（专属）视觉块**，用内联 SVG 把概念画出来，而不是用段落讲出来。文字服务于视觉，不是反过来。

---

## 1. 分层架构（Layering）—— 最重要的一条

首屏选一个属于本文的可视对象，让读者在翻页前就能看懂一个关键证据。例如客服成本实验用「工单小票」：更换规则时，同时更新规则名、涨幅和成本指数。别的题材重新选对象；不要复制小票换标题。长文的共享页首只负责层级：用 `--accent` 色刊头线、可均衡换行的主标题和带上划线的数据栏，专属图形由单页负责。手机、暗色和减少动态模式下，证据仍须可读。

| 层 | 文件 | 改它意味着 |
|----|------|-----------|
| **全站基底** | `_assets/insight.css` | 改 = 全站所有页面变样。**只在确实要换全站外观时动它**（换字体/色板/底纹/基础组件）。 |
| **全站行为** | `_assets/insight.js` | 主题切换、TOC 生成、scroll-spy、reveal 动画。一般不动。 |
| **单页强调色** | 每页 `<style>` 里覆盖 `--accent` / `--accent-soft`（+ 可选 `--accent-deep` / `--accent-ink`） | 改 = 只这一页的强调色变。**这是常规操作。** |
| **单页 bespoke 组件** | 每页 `<style>` 里新增专属 class（`.medium`、`.duo`、`.cage`…） | 改 = 只这一页的专属视觉变。**每页独立，不外溢。** |

**铁律：绝不为一篇页面去改 `_assets/insight.css`。** 单页的一切差异（颜色、组件）都写在自己 `<head>` 的 `<style>` 里。这样全站外观可以在 insight.css 一处统一升级，单页不被牵连、也不会污染别页。

> 底纹 `body::before`（蓝图点阵）是全站统一的工程氛围；某页要纯净背景，在该页 `<style>` 里 `body::before{content:none}` 关掉（特例 opt-out）。

**特例页 opt-out**（自定义设计、脱离全站外观）：除 `body::before{content:none}` 外，可能再加 `:root{--display:var(--serif)}` 让 display 字体回退。当前特例：`index.html`（首页）、`insights/cross/specflow_vericoding_*`（DM Serif + 焦橙）。原则：**统一多数，留特例**；特例是少数、有意的。

**反模式（snapshot drift 气味）**：单页 `<style>` 里**重新定义基础规则**（`body` / `h1` / `.toc-aside` / `.doc-header` 等）= 该页正偏离共享基底、冻成了「快照」。基础规则只该活在 `insight.css`；单页 `<style>` 只放 accent + bespoke 组件。看到这个气味 → 把基础规则还回 insight.css，让该页回到链接共享文件。

---

## 2. 页面骨架（Skeleton）—— 必须的结构

每篇 insight HTML 按这个顺序（复制 `_assets/_template_insight.html` 起步）：

```
<head>
  charset / viewport / title
  fonts <link>（或依赖 insight.css 的 @import，二选一）
  <script mermaid>（仅当用 mermaid 时；偏好 bespoke SVG，可省）
  <link rel="stylesheet" href="<相对深度>/_assets/insight.css">
  <style>  ← 本页 accent 覆盖 + bespoke 组件 CSS 全放这里
</head>
<body>
  .topbar > .topbar-inner
    .brand ( .brand-home[→首页] + 标题 + .brand-sub )
    .actions ( #tocBtn ☰  +  #themeBtn ◐ )
  #drawerOverlay
  aside#drawer ( h5 目录 + ul#drawerToc )
  .container
    aside.toc-aside ( h5 目录 + ul#toc )   ← 桌面侧栏，insight.js 从 article h2/h3[id] 自动生成
    article
      header.doc-header ( h1 + 副标题 p + .doc-meta + .hero-stats + 信源链接 )
      .lede                       ← 核心论点
      .callout.callout-accent     ← 「一页要点」
      h2#id × N ( <span class="sec-num">一</span>标题 + <a class="anchor"> + p.kicker )
        … bespoke 视觉块 / .table-wrap / .callout …
      <hr/> + 修订记录 p
      .doc-footer ( → 总索引 / 相关篇 )
  <script src="<相对深度>/_assets/insight.js">
</body>
```

**insight.js 依赖的 hook（不要改名）：** `#tocBtn` `#themeBtn` `#drawerOverlay` `#drawer` `#drawerToc` `#toc`。`article h2/h3[id]` 自动进 TOC。主题存 `localStorage: site-theme`。

---

## 3. 必需组件（Required components）—— 每篇长洞察都该有

| 组件 | class | 作用 | 备注 |
|------|-------|------|------|
| 元数据 | `.doc-meta` | manifest 收录的依据 | **必填**，否则页面不进索引。见 §7 |
| 顶部数据条 | `.hero-stats > .hero-stat` | 杂志感「数据条」，3–4 个关键数 | `<div class="num">16<small>MB</small></div><div class="lab">…</div>` |
| 核心论点 | `.lede` | 加粗一句结论抓读者 | 左边框 accent + 渐隐底 |
| 一页要点 | `.callout.callout-accent` | 5–7 条 bullet 速览 | `.callout-tag`「一页要点」 |
| 章节序号 | `<span class="sec-num">一</span>` | 中文序号 + h2 | 序号用 display 斜体、accent 色 |
| 小标题眉 | `p.kicker` | h2 下方一行英文/定位 | mono、字间距大、带「—」前缀 |
| 表格 | `.table-wrap > table` | 任何表格都包一层 | 自带横向滚动 |
| 提示框 | `.callout` + `-pro/-con/-warn/-info/-accent` | 风险/判断/行动框 | `.callout-tag` 标题 |
| 卡片网格 | `.card-grid > .card` | 并列要点 | `.card-eyebrow` 小标题 |
| 外部图（可选） | `.ext-fig > img + figcaption` | 论文图 / 演讲截帧 / 产品截图 | 用法见 §4.5；不抵扣 ≥3 SVG 名额 |
| 入场动画 | `.reveal`（+ `.d1`–`.d4` 延迟） | 滚动触发淡入 | insight.js 自动加 `.in` |
| 页脚 | `.doc-footer` + 修订记录 | 回索引 / 相关篇 / 修订日期 | |

---

## 4. Bespoke 视觉块 —— 真正的区分度

### 4.1 硬性要求
- 每篇长洞察 **≥3 个 bespoke 视觉块**（不是共享组件，是本页专属）。
- 每个块 = 一组**本页命名**的 class（如 `.medium`/`.duo`/`.flow`/`.cage`/`.pats`/`.gate`），CSS 写在本页 `<style>`。
- 视觉主力用**内联 SVG**（stroke 描边、`currentColor`、配色取自 token）——**bespoke SVG 是主力，外部图片是补充**，外部图片**不抵扣 ≥3 个 SVG 块的名额**。外部图片的用法见 §4.5。

### 4.2 一个 bespoke 块的标准 recipe
1. **命名**：取一个语义化的顶层 class（如 `.cage`），子元素带前缀（`.cage-core` `.cage-bar` `.cage-verdict`）。
2. **容器**：`border-radius: 12–18px`、`var(--surface)` 底、`var(--border)` 描边、`var(--shadow)` 阴影。
3. **交互**：hover 微动（`transform: translateY(-3px)` + border 变 accent）。
4. **入场**：顶层加 `.reveal`。
5. **响应式**：`@media (max-width: 760/820/860/980/1024px)` 降列 / 改方向（如横向箭头转纵向 `↓`）。
6. **图标**：统一用 Lucide 风格 24×24 描边 SVG（`stroke-width="1.7"` `stroke-linecap="round"` `stroke-linejoin="round"` `fill="none"`）。

> ⚠ **标题层级别污染 TOC**：`insight.js` 会把 `article h2/h3[id]` 自动收进侧栏 TOC。bespoke 视觉块里的**标签性文字用 `div` / `h4`**（不加 `id`），**不要**用 `h2/h3[id]`，否则 TOC 被视觉块标题刷屏。只有真正的正文章节才用 `h2/h3[id]`。

### 4.3 SVG 硬规则
- **字体**：SVG 内文字一律用样式表指定（`.xxx text { font-family: var(--mono) }`）；**不要**在 SVG 属性里写 `var()`（仅 CSS 上下文解析）。display 数字另起一条 `.nums text { font-family: var(--display); font-weight:700 }`。
- **`var()` 陷阱（完整版）**：`var(--x)` 在 SVG 表现属性里**不解析**——`fill="var(...)"`、`stroke="var(...)"`、`stop-color="var(...)"`、`font-family="var(...)"` 全都会失效。正确做法：用 `<g style="color:var(--x)">` 包一组 + 内部 `stroke="currentColor"`；需要双色时用内联 `style="fill:var(--x)"`（`style` 属性走 CSS 上下文，能解析）。**`currentColor` 写在表现属性里是 OK 的**（它不是 `var()`）。
- **着色**：用 `<g style="color:var(--accent)" stroke="currentColor">` 包一组；数据可视化配色取 token：`--pro` `--con` `--warn` `--info` `--rust`。
- **无障碍**：每个装饰性 `<svg>` 加 `role="img" aria-label="…"`。
- **动画**：克制的循环（`orbit` 旋转、`dash-flow` 流光、`live-pulse` 呼吸），**必须**在页尾 `@media (prefers-reduced-motion: reduce)` 里关掉本页动画。

### 4.4 已验证的视觉模式（建页时按概念选型）
| 想表达 | 推荐模式 | 参考页 class |
|--------|---------|-------------|
| 范式转移 / 前后对比 | 双态对照（左旧右新 + 中间箭头） | `.shift` / `.medium` |
| 概念嵌套层级 | 套娃式嵌套框 | `.nest` |
| 循环 / 自运转系统 | 中心闭环 + 节点 + 基座 | `.engine` |
| 流程 / 流水线 | 横向 N 步 + 步间箭头 + 循环回注 | `.pipe` / `.flow` |
| 递进风险 / 多维度 | 递进卡片（带严重度条） | `.debts` |
| 同名不同物 / 对照 | 双卡 + VS 标 | `.duo` |
| 约束 / 边界 | 中心物 + 放射栅栏 | `.cage` |
| 模式清单 / 能力集 | 图标卡网格 + 横通栏 | `.mods` / `.pats` |
| 启用条件（AND 逻辑） | 开关/LED 卡 + AND 注脚 | `.gate` |

### 4.5 外部图片（`.ext-fig`）—— 何时用、怎么放

> **默认仍是 bespoke SVG**。外部图片只在「保真」价值大于「统一」价值时用，且**不抵扣** §4.1 的 ≥3 个 SVG 块。

**白名单（可以用）**
- 论文 / 演讲 / 官方博客里的**关键图表**（用 SVG 复刻会失真、也侵占我们的原创视觉配额）。
- 产品 UI **真实截图**、演示视频**截帧**、真实终端输出。
- 无法/不必用 SVG 还原的**照片**（人物、实物、场景）。

**黑名单（别用）**
- 装饰性 stock photo、emoji-like 插画、AI 生图占位。
- 可以用 SVG 讲清楚的概念图（这是我们的主力表达，图片会稀释风格）。
- **外链**：所有图片必须落库到仓库内。外链有 CSP + 失效风险。

**存放约定**
- 就近存放：
  - `readings/` 用 `readings/_media/<slug>/xxx.webp`
  - `insights/<audience>/` 用 `_assets/media/<slug>/xxx.webp`
  - `frontier/vendors/<v>/deep_dives/` 用 `frontier/vendors/<v>/_media/<slug>/xxx.webp`
  - `opensource-analysis/` 用 `opensource-analysis/_media/<slug>/xxx.webp`
- **格式**：优先 `.webp`（透明用 `.png`）；单张 ≤ 400 KB、宽度 ≤ 1600 px；`_media/` / `_assets/media/` 都以 `_` 开头，不进 manifest。
- **文件名**：snake_case，描述内容（`training_loss_curve.webp`、`slide_15_moore_law_end.webp`）。

**标记结构（用共享组件 `.ext-fig`，CSS 在 `_assets/insight.css`）**

```html
<figure class="ext-fig">
  <img src="./_media/2026-07-dylan-patel/slide_18_cost_curve.webp"
       alt="Dylan Patel 演讲第 18 页：训练成本随规模呈 log-log 上升"
       loading="lazy" width="1600" height="900">
  <figcaption>
    Dylan Patel · <cite>Hardware/Software Co-design</cite> 演讲 18 页 ·
    <a href="https://youtu.be/f6D_aiy8qyU?t=1240" rel="noopener">来源</a> · 抓取 2026-07-06
  </figcaption>
</figure>
```

**硬约束**
- `alt` **必填**：一句话描述图中信息（不是「图 1」这种废话）；纯装饰用 `alt=""`。
- 每张图配 `<figcaption>`：**来源链接 + 抓取日期**（视频加 `?t=` 秒数定位）；这是「判断台」的引用纪律。
- 白底截图在暗色下会刺眼——依赖 `.ext-fig img` 在暗色主题下的兜底处理（见 `_assets/insight.css`）。
- 尊重版权：只用「合理引用」范畴内的截图/图表；对完整幻灯片/长图，宁可裁到核心区域。

---

## 5. 配色 / Accent 登记

**每页选一个与众不同的 accent**（写在本页 `:root`），**避免与语义色撞车**：

| 已用 accent | 色 | 页面 |
|-------------|-----|------|
| 默认 | `#4338ca` indigo | （未覆盖时） |
| teal | `#0d9488` | Loop Engineering |
| blue | `#2563eb` | Dynamic Workflows（注：与 `--info` 同值，老页，新页避免） |
| violet | `#7c3aed` | Artifacts |
| wine/mulberry | `#831843` / dark `#fda4af` | Harness × RSI（Lilian Weng 深度解读） |
| graphite | `#475569` / dark `#94a3b8` | AI-Native Engineering 五阶段（阅读材料） |
| deep-terracotta | `#7c2d12` / dark `#f97316` | Org-Chart 陷阱 · 单身份 Agent（ToB 洞察） |
| compass-indigo | `#3730a3` / dark `#a5b4fc` | Field Guide to Fable · Finding Your Unknowns（阅读材料） |
| fuchsia | `#a21caf` / dark `#e879f9` | 删掉 80% 的系统提示词 · Boris Cherny × YC（阅读材料） |
| brass/gold | `#a16207` / dark `#fbbf24` | agency-agents · Persona 编译器（开源拆解） |
| cyan/sky | `#0891b2` / dark `#22d3ee` | Cursor Origin · AI 原生代码托管（厂商深度） |
| alarm-crimson | `#c81e4a` / dark `#ff8fa8` | 能力与失控同曲线（跨市场洞察） |
| harbor-blue | `#1e6091` / dark `#7cc4e8` | Agent 安全底座收敛（跨市场洞察） |
| plasma-indigo | `#4f46e5` / dark `#9aa8ff` | Agent 运行时被商品化（跨市场洞察） |
| molten-orange | `#c2410c` / dark `#fdba74` | 跑分通胀与评测归因（跨市场洞察） |
| grok-plum | `#7d2e68` / dark `#e29ac9` | Grok Bot · xAI 常驻 AI 同事进企业（厂商动态） |
| amethyst | `#8b2fb0` / dark `#dd9cf0` | 模型接入被商品化 · 用脚投票（跨市场洞察） |
| slate-violet | `#5a4b81` / dark `#b8a9e6` | 变革性 AI 的三种经济剧本（阅读材料） |
| field-olive | `#68722b` / dark `#c4d264` | 执行趋近于免费，责任没有 · Shopify River（阅读材料） |
| mineral-green | `#28685a` / dark `#79c9b5` | 最后 10% 才是产品 · Grok Bot 七周构建法（阅读材料） |
| ledger-navy | `#153a5c` / dark `#89b7d8` | 基座单位经济学拐点（跨市场洞察） |
| ledger-emerald | `#1b5e3f` / dark `#7fcfa0` | FDE 工业化 · Anthropic $100M（跨市场洞察） |
| guardian-cobalt | `#1e40af` / dark `#93c5fd` | Muse · 把信任工程化（跨市场洞察） |
| petroleum-plum | `#514368` / dark `#c7b5e9` | DeepSeek Super Agent · 事件驱动控制面（开源拆解） |
| copper-rose | `#99524c` / dark `#eab0a4` | Agent Memory 的组成 · 从当场记录到事后校正（`frontier/vendors/anthropic/deep_dives/2026-11-10_components-of-agent-memory.html`） |
| patina-blue | `#366b73` / dark `#91cbd1` | 下一位客户是 Agent · Vercel 的验证、信任与平台策略（`readings/2026-11_agent-customer-verification-trust.html`） |
| clay-copper | `#8c6047` / dark `#d7b397` | Fable 5.2 · 把 Agent 围绕「完成」组织起来（`insights/cross/2026-11_organize-agents-around-completion.html`） |
| aubergine-brown | `#70483f` / dark `#d9aa9b` | AWS Reimagine · 从 AI 采用到业务价值（`readings/2026-11_ai-value-operating-model.html`） |
| moss-ledger | `#53652f` / dark `#b8cd87` | Revolut · 产品能加速，组织怎样跟上？（`readings/2026-11_product-bets-distribution-ai-organization.html`） |
| plum-pencil | `#795578` / dark `#dbb0d7` | 模型升级后，哪些 Agent 规则该退休？（`readings/2026-12_unhobbling-agent-harnesses.html`） |
| workshop-bronze | `#88623b` / dark `#dbb687` | Claude 3D Builds · 拆开一台显示屏（`frontier/vendors/anthropic/deep_dives/2026-12-24_claude-3d-builds.html`） |
| drawing-steel | `#335b70` / dark `#95c5d8` | 已经有 Blender，什么时候还值得用 Sculta？（`opensource-analysis/2026-12_sculta-verifiable-geometry.html`） |
| norstar-violet | `#6151a3` / dark `#c4b6ff` | 从 ADE 到企业大脑（`insights/tob/2026-12_enterprise-brain.html`）：可点选的三层职责图、并行证据轨与双目标预算推演 |

**禁用页面 accent（它们是语义色，撞了会让 callout/pill 失去含义）：**
`--warn #b45309` · `--con #dc2626` · `--pro #16a34a` · `--info #2563eb`

**暗色必须配套**：本页 `<style>` 里同时写 `[data-theme="dark"]` 的 `--accent` / `--accent-soft` / `--accent-ink` 变体（参考 Artifacts 页）。

**完整 token 清单**见 `_assets/insight.css` `:root` 与 `[data-theme="dark"]`。

---

## 6. 可访问性 & 响应式（底线）
- 每个 `<svg>` 有 `role="img" aria-label`。
- 断点：`1024px`（TOC 侧栏隐藏 / 抽屉出场）、`980/860/820/760`（网格降列）、`640/560`（数据条/卡片 2 列或 1 列）。
- 锚点偏移已由 `--anchor-offset: 88px` 处理；新增固定头组件时别破坏它。
- 所有动画受 `@media (prefers-reduced-motion: reduce)` 约束。
- 中英文混排：标题中英用 `<span class="en">`（display 斜体 / accent 色）。

---

## 7. 文件 / 路径 / manifest（发布机制要点）

> 完整发布规范见 `.cursor/rules/site-publishing.mdc`，这里只列与视觉相关的硬约束。

- **四大板块按「价值形态」分，不按「关于谁」分**（避免一篇文章两边都想放）：
  - **前沿洞察** `insights/` = 这篇的核心价值是**我的原创论点 / 前瞻判断**（市场只是原料）。
  - **厂商动态** `frontier/` = 价值是**如实还原 + 快评某公司的一手动作**（重点在准确记录它做了什么）。
  - **阅读材料** `readings/` = 第三方公开内容（论文 / 播客 / 演讲 / 视频）的深度解读。
  - **开源拆解** `opensource-analysis/` = GitHub 开源项目的代码级拆解。
  - **判定看核心价值，不看提到了哪家公司。** 例：《Anthropic Managed Agents · 第三条路》落点是「第三条路」这个原创论点 → 归**洞察**，而「Anthropic」降级成主题标签（在厂商语境下靠 tag 照样筛得到）。公司名一律是横切标签，不是板块。
- **位置**：`insights/{tob,toc,cross}/YYYY-MM_<slug>.html`；阅读材料 = `readings/YYYY-MM_<slug>.html`；opensource = `opensource-analysis/`。
- **相对路径深度**（到 `_assets/`）：
  - `insights/<audience>/` → `../../_assets/`
  - `insights/<audience>/<subdir>/` → `../../../_assets/`
  - `readings/` → `../_assets/`
  - `frontier/vendors/<v>/deep_dives/` → `../../../../_assets/`
- **`.doc-meta` 必填**（manifest 解析规则）：
  - 第 1 个 `<span>` = 日期（`YYYY-MM-DD` / `YYYY-MM` / `YYYY-QN`）
  - 含「ToB/B端/企业」→ tob；「ToC/C端/消费者」→ toc；「跨市场」→ cross
  - 其余 span = 主题标签；状态 = 草案 / 对内 / 可对外 / 已归档
  - **两枚判断印章（全站每篇必填）**：写 `<span>时机：X</span>` `<span>信心：Y</span>`，会自动渲染成首页 feed / 精选卡上的两枚圆形钤印。这是「判断台」的通用批注层 —— 不管洞察 / 厂商 / 阅读 / 开源，读完都留一句判断。
    - 时机（这个信号多久会影响我们 / 该多快行动）：`已发生` / `进行中` / `6–12 月` / `1–2 年` / `2 年+`
    - 信心（我多确定这个判断成立 / 这个信号有多可信）：`高` / `中` / `观察中`
    - 语义按板块自适应：洞察=我的预测应验窗口；厂商/阅读/开源=这个一手信号对我们的意义与可信度。
    - 若文章没写，`_assets/stamps.json` 里按 path 的兜底值才会生效（文章内写的优先）。
- **`_` 开头的目录/文件**（`_drafts/`、`_source/`、`_test.html`）不进 manifest。
- **预览必须用** `python3 serve.py`（UTF-8 + `/_manifest.json` 动态端点）。
- **新增/改 HTML 后**：`python3 _assets/build_manifest.py` 重建静态快照（`file://` 访问场景需要）。
- **站点边界**：`projects/`、`references/` 不进导航。

---

## 8. 新建 insight 页面 · Pre-flight 清单

```
- [ ] 从 _assets/_template_insight.html 复制起步，放对目录、命名 YYYY-MM_<slug>.html
- [ ] 相对路径深度算对（到 _assets/）
- [ ] <style> 里设本页 accent（避开语义色）+ 暗色变体
- [ ] doc-header：h1（中英混排）+ 副标题 + doc-meta（日期/受众/标签/状态 + 两枚印章「时机：X」「信心：Y」）+ hero-stats + 信源链接
- [ ] lede 核心论点 + callout-accent「一页要点」
- [ ] ≥3 个 bespoke 视觉块（命名 class + 内联 SVG + reveal + 响应式）
- [ ] SVG 有 role/aria-label；动画有 reduced-motion 兜底
- [ ] 章节用 sec-num + kicker；表格包 .table-wrap；判断框用对应 callout
- [ ] doc-footer：回总索引 + 相关篇 + 修订记录
- [ ] hook 齐全：#tocBtn #themeBtn #drawer* #toc，<script insight.js>
- [ ] python3 _assets/build_manifest.py → 确认被收录、title/date/audience/tags 正确
- [ ] python3 serve.py 肉眼验收亮/暗两套主题 + 移动端
```

---

## 9. 如何更新本标准（这就是「可更新」的那一处）

1. **小改**（新组件 recipe、新 accent、措辞）：直接编辑本文。
2. **新 gold-standard 页落地后**：把它的**新** bespoke 模式回填到 §4.4 表格 + §5 accent 登记（保持「标准 = 最佳实践的提取」闭环）。
3. **全站外观升级**：改 `_assets/insight.css`，再回来同步本文的 §1/§3/§5 token 描述。
4. 改完 **`python3 _assets/build_manifest.py` 不影响本文**（本文是 Markdown，不进 manifest）。
5. enforcer（`CLAUDE.md` / `.cursor/rules/insight-visual.mdc`）**只放不变的几条铁律 + 指针**，细节全在本文，避免三处漂移。

> 原则：**标准本体只此一份；enforcer 越薄越好。**
