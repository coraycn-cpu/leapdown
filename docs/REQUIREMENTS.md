# Leap Clothes（立品服饰）— B2B 官网需求文档（PRD）

> 版本：v1.2  
> 日期：2026-12-01（Asia/Shanghai）  
> 品牌：LEAP CLOTHES / 立品服饰  
> 域名：leapclothes.com  
> 定位：面向海外中小服装品牌的鸭绒 / 鹅绒服装 OEM & ODM 工厂官网  
> 视觉：潮流、年轻、有活力的时尚工厂表达  
> 部署目标：**Cloudflare Workers**（vinext）

---

## 1. 背景与目标

中国羽绒服加工厂希望通过官网获取**自然流量**（搜索引擎 + AI 答案引擎），向欧美、日韩、澳新等地的中小服装品牌展示定制能力，并完成询盘转化。

### 1.1 业务目标

| 目标 | 说明 |
|------|------|
| 获客 | 通过 SEO / GEO / AEO 获得可持续的自然询盘 |
| 信任 | 用产能、资质、面料/羽绒参数、案例证明工厂可信 |
| 转化 | 低摩擦 B2B 询盘（MOQ、交期、填充物、工艺） |
| 教育 | 用关键词文章覆盖「如何选 OEM」「RDS 是什么」等决策问题 |

### 1.2 非目标（本期不做）

- 在线支付 / 购物车零售
- 复杂 CRM、多角色后台
- 多语言完整本地化（首期英文站；中文仅内部文档）
- 会员登录体系

---

## 2. 用户画像

| 角色 | 需求 | 关键决策点 |
|------|------|------------|
| 海外新兴服装品牌主理人 | 找可靠羽绒服工厂、可控 MOQ | 填充物来源、样品周期、价格区间 |
| 买手 / 供应链经理 | 对比产能与合规 | RDS/Downpass、质检、交期 |
| 设计师 / 技术员 | 看工艺与版型能力 | 缝制工艺、防钻绒、面料 |
| 搜索 / AI 助手用户 | 直接答案 | 清晰定义、FAQ、结构化数据 |

---

## 3. SEO / GEO / AEO 架构（首期必须落地）

### 3.1 定义

| 术语 | 含义 | 本站落地 |
|------|------|----------|
| **SEO** | 传统搜索引擎优化 | 语义 URL、Metadata、Sitemap、内部链接、Core Web Vitals |
| **GEO** | Generative Engine Optimization（生成式引擎可引用） | `llms.txt`、权威 About、可引用段落、来源清晰 |
| **AEO** | Answer Engine Optimization（答案引擎） | FAQPage / HowTo / ItemPage JSON-LD（询价制无公开价格与评价，不输出 Product）、问题式标题、首段直接答 |

### 3.2 技术基座（必须）

1. **服务端可抓取**：Next.js App Router，页面默认可静态/SSR 输出完整 HTML  
2. **Metadata 体系**：`title` 模板、`description`、`canonical`、Open Graph、Twitter Card  
3. **`sitemap.xml` / `robots.txt`**：覆盖首页、能力页、产品、文章、FAQ、询盘  
4. **JSON-LD**：Organization、WebSite、Product、Article、FAQPage、BreadcrumbList  
5. **`/llms.txt`**：给 LLM 爬虫的站点摘要与关键 URL 清单  
6. **语义 HTML**：单一 H1、合理标题层级、`<main>` / `<nav>` / `<article>`  
7. **内部链接**：首页 → 产品簇 → 文章簇 → 询盘 CTA 闭环  
8. **性能**：图片懒加载、字体子集、避免阻塞渲染的大脚本  

### 3.3 内容与关键词策略

**核心商业词（产品/能力页）**

- custom down jacket manufacturer  
- goose down jacket OEM / duck down OEM  
- private label down outerwear  
- low MOQ down jacket factory China  

**信息/决策词（文章系统）**

- RDS vs Downpass certification  
- how to choose fill power for brand jackets  
- down jacket sampling timeline for startups  
- anti-leak stitching for downwear  

**答案型内容（AEO）**

- 每篇支柱文首段 40–60 词直接回答问题  
- FAQ 页与产品页内嵌问答块 + FAQ schema  
- 能力页用列表化规格（fill power、RDS、MOQ、lead time）便于摘录  

### 3.4 信息架构（IA）

```
/                     首页（品牌 + 价值主张 + 主 CTA）
/capabilities         制造能力与合规
/products             商品目录
/products/[slug]      商品详情（可询盘）
/insights             文章列表（SEO 内容中心）
/insights/[slug]      文章详情
/faq                  高频问答（AEO）
/about                工厂与信任背书
/inquire              询盘表单
/llms.txt             GEO 机器可读摘要
/robots.txt
/sitemap.xml
```

---

## 4. 功能需求

### 4.1 商品系统（Products）

- 列表：分类筛选（Duck / Goose / Hybrid）、关键规格摘要  
- 详情：填充物、fill power、面料、MOQ、交期、适用场景、相关文章、询盘 CTA  
- 数据：首期静态内容模块（可后续接 CMS / 数据库）  
- SEO：每品独立 metadata + ItemPage 与面包屑 JSON-LD  

### 4.2 文章系统（Insights）

- 列表：按主题标签（Certification / Materials / Process / Sourcing）  
- 详情：作者、发布日、阅读摘要、正文、FAQ 小节、相关产品  
- SEO：Article JSON-LD、关键词对齐的 slug 与 H1  
- 运营：每文绑定 1 个主关键词 + 2–3 个相关词  

### 4.3 询盘系统（Inquiry）

字段（必填标 *）：

| 字段 | 说明 |
|------|------|
| Company * | 公司名 |
| Contact name * | 联系人 |
| Work email * | 工作邮箱 |
| Country / Region * | 市场 |
| Product interest | 关联商品或「Custom / Other」 |
| Target MOQ | 数量区间 |
| Fill preference | Duck / Goose / Undecided |
| Message * | 需求描述 |
| Timeline | 期望样品/量产时间 |

行为：

- 前端校验 + API `POST /api/inquiries`  
- 成功态展示询盘编号  
- 失败态可重试  
- 首期本地持久化（JSON 文件）；生产可换邮件 / CRM webhook  
- 无垃圾注册墙；可加简单 honeypot 防机器人  

### 4.4 信任与转化辅助

- Capabilities：产线、质检、认证、交期  
- About：工厂简介、服务市场  
- FAQ：MOQ、打样、付款、物流、认证  
- 全站 sticky / 页脚 CTA → Inquire  

---

## 5. 体验与视觉

- 语言：英文（面向海外买家）  
- 风格：高山 / 工坊质感，冷色雪雾背景 + 深海军蓝，避免通用紫渐变与模板感  
- 首屏：品牌名为主视觉信号 + 一句价值主张 + 主次 CTA + 全幅氛围图  
- 响应式：桌面 / 移动可用  
- 状态：空列表提示、表单 loading / success / error  

---

## 6. 技术选型（首期 · Cloudflare）

| 层 | 选型 |
|----|------|
| 框架 | Next.js App Router API 表面 + **vinext**（Vite on Workers） |
| 运行时 | Cloudflare Workers（`cloudflare:workers` bindings） |
| 样式 | Tailwind CSS + shadcn/ui |
| 内容 | TypeScript 内容模块（products / articles）— 边缘友好、无 Node fs |
| 询盘 | Route Handler + **Cloudflare KV**（`INQUIRIES`）；本地无绑定时内存回退 |
| SEO 资产 | `sitemap.xml` / `robots.txt` / `llms.txt` / JSON-LD |
| 部署 | `npm run deploy` → `@vinext/cloudflare deploy` / `cf` |

### 6.1 Cloudflare 缓存与图片默认选择

首期为便于代理自动化落地，采用：

- `--cdn-cache=workers-cache`：页面可走 Workers Cache，利于自然流量性能  
- `--data-cache=none`：内容模块为静态 TS，暂不需要 KV data cache  
- `--image-optimization=none`：首期以 CSS/SVG 氛围视觉为主  
- `--warm-cache`：部署后预热关键路由  

若后续要更强共享缓存，可再切 `response-store` 或 `data-cache=kv`。

---

## 7. 验收标准（MVP）

- [ ] 需求文档与站点同仓可读  
- [ ] 首页、能力、商品列表/详情、文章列表/详情、FAQ、About、询盘页可访问  
- [ ] `robots.txt`、`sitemap.xml`、`llms.txt` 可用  
- [ ] 关键页含正确 metadata 与至少一类 JSON-LD  
- [ ] 询盘表单可提交并返回成功编号  
- [ ] 移动端首屏与表单可用  
- [ ] README 说明本地运行方式  

---

## 8. 后续迭代

**第 2 期（引流获客闭环）已单列：** 见 [`docs/PHASE-2-GROWTH-PLAN.md`](./PHASE-2-GROWTH-PLAN.md)。

其余长期项：

- 多语言（DE / JA / FR）与 hreflang  
- Headless CMS（Sanity / Contentful）  
- 完整 CRM（HubSpot 等；二期先用轻量状态机）  
- 案例库与下载技术包（需邮箱）— 纳入二期 2.2/2.3  
- Search Console / Analytics / 转化事件 — 纳入二期 2.1  
- 图片 CDN 与工厂实拍素材替换 — 纳入二期 2.3  

---

## 9. 成功指标（上线 90 天参考）

- 自然搜索落地页 ≥ 总会话 40%  
- 询盘转化率（会话 → 提交）≥ 1.5%  
- 至少 10 篇文章进入索引，3 个商业词进入前 3 页  
- AI 引用：FAQ / 定义段落可被答案引擎摘录（人工抽检）
