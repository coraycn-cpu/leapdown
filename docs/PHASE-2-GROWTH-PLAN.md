# Leap Clothes 第 2 期计划：引流获客与询盘闭环

> 版本：v1.0  
> 日期：2026-12-02（Asia/Shanghai）  
> 站点：https://leapclothes.com  
> 目标：从「能展示、能询盘」升级为「可持续获客 → 转化 → 跟进」的闭环

---

## 0. 一期现状与缺口

### 已具备（一期）

- 英文 B2B 官网：首页 / 能力 / 产品 / Insights / FAQ / About / Inquire
- SEO/GEO/AEO 基座：metadata、sitemap、robots、llms.txt、JSON-LD、FAQ 直答
- 询盘链路：表单 → KV 存档 → Cloudflare Email 通知 → 后台 inbox + WhatsApp 浮窗
- 商业承诺文案：MOQ 50、样衣约 2 周、大货约 4 周起、样品费单款满 150 件可累积退还、24h 报价
- 内容资产：产品程序 10+、Insights 系列文章（羽绒分级 / 工艺问题）等

### 关键缺口（二期要补）

| 环节 | 缺口 | 影响 |
|------|------|------|
| 引流 | 缺 Search Console / Analytics、缺意图落地页、内容更新节奏未产品化 | 流量不可度量、难放大 |
| 转化 | 询盘路径分散、缺引导资产（报价清单/技术包）、成功页弱、缺 UTM | 会话难变成询盘 |
| 跟进 | 仅邮件+后台列表，无状态机、无自动二次触达 | 询盘易漏跟 |
| 信任 | 缺真实案例、工厂实拍、客户证言 | 高意向买家犹豫 |
| 分发 | 几乎只靠站内 SEO，缺外链与社媒触点 | 冷启动慢 |

---

## 1. 二期北极星目标

**形成获客询盘闭环：**

```text
发现（搜索 / AI / 社媒 / 外链）
  → 落地（意图页 / 文章 / 产品）
  → 信任（案例 / 参数 / FAQ）
  → 行动（询盘表单 / WhatsApp）
  → 响应（24h 估价 + 邮件/WhatsApp）
  → 跟进（状态跟进 + 复盘）
  → 再引流（案例内容反哺 SEO）
```

### 90 天成功指标（建议）

| 指标 | 目标 |
|------|------|
| 自然搜索会话占比 | ≥ 40% |
| 会话 → 询盘提交转化率 | ≥ 1.5%–2.5% |
| 月有效询盘（可报价） | 稳步上涨（以基线+30% 为第一里程碑） |
| 索引文章数 | ≥ 25（含一期） |
| 商业词进入 Google 前 3 页 | ≥ 5 个 |
| 询盘 24h 首次响应率 | ≥ 95% |
| WhatsApp 点击 → 对话率 | 可追踪（建 UTM） |

---

## 2. 闭环架构（四条腿）

### A. 引流层（Traffic）

1. **Search Console + Analytics**  
   - Google Search Console、Bing Webmaster  
   - Cloudflare Web Analytics 或 GA4（优先轻量、隐私友好）  
   - 关键转化事件：`inquire_submit`、`whatsapp_click`、`product_cta_click`

2. **意图落地页（Landing by intent）**  
   比「泛首页」更接近搜索词，例如：  
   - `/oem/low-moq-down-jacket`（低起订）  
   - `/oem/goose-down-private-label`（鹅绒私标）  
   - `/oem/rds-ready-down-factory`（合规）  
   - `/oem/fashion-puffer-manufacturer`（潮流款）  
   每页：痛点 → 能力证据 → 交期/MOQ → 案例摘要 → 询盘 CTA

3. **内容引擎（周更）**  
   - 每周 1–2 篇 Insights（决策词 + 商业词混排）  
   - 每月 1 个「对比/清单」长文（可下载线索可选）  
   - 把询盘高频问题反写成 FAQ / 文章（闭环喂料）

4. **GEO / AEO 强化**  
   - 每篇首段 Direct Answer  
   - 关键定义页可被 AI 引用（清洁度、FP、80/20）  
   - 保持 `llms.txt` 与商业事实同步更新

5. **外部分发**  
   - LinkedIn：Yam / 公司页每周 2 条（产品细节 + 工厂知识）  
   - 目录与外链：服装制造目录、供应商平台简介页回链官网  
   - 邮件签名 / 报价单底部固定 leapclothes.com + Inquire

### B. 转化层（Conversion）

1. **统一 CTA 系统**  
   - 文章末、产品末、能力页、FAQ：同一话术 + 预填商品字段  
   - 移动端：WhatsApp 与 Inquire 并重（海外买家偏好即时沟通）

2. **询盘体验升级**  
   - 成功页：展示 LC 编号 + 下一步（24h 内估价 / 可补资料清单）  
   - 可选「最短路径」：姓名 + 邮箱 + 需求（已有）+ 一键加 WhatsApp  
   - UTM / 来源字段写入 KV（`utm_source`、`landing_path`、`referrer`）

3. **信任资产**  
   - 案例页 `/cases`：3–6 个匿名或授权案例（品类、MOQ、交期、结果）  
   - 工厂实拍替换部分 AI 配图（车间、充绒、验货）  
   - 「报价前准备清单」可分享页（降低无效询盘）

4. **线索磁铁（可选）**  
   - 《Down OEM Brief Template》PDF：邮箱换下载 → 进入 nurture 列表  
   - 不替代主询盘，作为顶部漏斗

### C. 响应与跟进层（Response Loop）

1. **询盘状态机（轻量）**  
   后台字段：`new → quoted → sampling → won/lost`  
   - 邮件通知已有；补：状态变更备注、下次跟进日

2. **标准回复包（运营）**  
   - 首次回复模板（英）：确认收到 LC#、需补充资料、估价窗口  
   - WhatsApp 首次话术  
   - 未回复 48h / 7 天轻触达模板

3. **SLA 看板**  
   - 后台显示：今日新询盘、超时未回、本周转化  
   - 目标：24h 响应率可视化

### D. 度量层（Measurement）

| 事件 | 用途 |
|------|------|
| `page_view` + landing | 渠道质量 |
| `cta_click` | 页面转化热力 |
| `inquire_submit` + LC id | 核心转化 |
| `whatsapp_click` | 即时沟通分流 |
| `email_notify_result` | 技术健康（已有雏形） |

每周复盘：Top 落地页、Top 询盘来源、流失步骤、内容缺口。

---

## 3. 分期实施（建议 3 个冲刺）

### Sprint 2.1 — 度量与转化补强（优先）

**工程**

- [x] 轻量转化事件 `/api/events`（page_view / cta_click / inquire_submit / whatsapp_click）→ KV
- [x] 询盘写入 `utm_*`、`landingPath`、`referrer`、`userAgent`
- [x] 询盘成功页强化（LC#、下一步、WhatsApp 深链带 LC#）
- [x] 全站 CTA 组件统一（文章/产品/FAQ → `InquireCta`）
- [x] WhatsApp 浮窗点击埋点
- [x] 接入 Search Console / CF Web Analytics（站长已完成；清单见 `docs/ops/analytics-setup.md`）

**运营**

- [x] 首次回复英文模板定稿（`docs/ops/first-reply-template.md`）
- [x] 48h / 7 天跟进模板（`docs/ops/follow-up-templates.md`）
- [x] Gmail 标签规则说明已写入首次回复模板文末（站长按需创建过滤器）

**验收**：任意询盘可追溯来源页；成功页可继续 WhatsApp；后台能看到 UTM。

### Sprint 2.2 — 引流内容与意图页

**工程 / 内容**

- [x] 新增 4 个 OEM 意图落地页（`/oem/*`）+ 索引页 `/oem`
- [x] 增补引流 Insights（成本驱动因素、出口包装）并配图
- [x] FAQ 扩写：报价准备、验货、工艺标准、时尚款能力
- [x] 内链矩阵：意图页 ↔ 产品 ↔ 文章 ↔ 询盘；导航/sitemap/llms 已挂
- [x] 周更节奏持续（W49 样品费+RDS SC/TC；W50 提前交期日历+tech pack；叠加 Sprint 引流文已超目标篇数）— 后续按 backlog 续写

**运营**

- [x] Search Console / Analytics 已由站长完成（Sprint 2.1 尾）
- [x] LinkedIn 发布日历（8 条）— 见 `docs/ops/linkedin-calendar.md`（发布勾选由站长完成）

**验收**：意图页进入索引；内链从文章可 2 跳到询盘。

### Sprint 2.3 — 信任资产与跟进闭环

**工程**

- [x] `/cases` 案例模块（3 个起步）+ 详情页
- [x] 后台询盘状态（new/quoted/sampling/won/lost）+ 备注 + 下次跟进日 + 状态筛选
- [x] 跟进超时红标（后台 overdue）+ SLA 摘要（New 24h / Overdue / Active 7d）
- [x] 邮箱下载 lead magnet：`/resources/oem-brief` + KV 线索列表 `/admin/leads`
- [x] 报价前准备清单可分享页（同上）
- [x] 增补 QC Insights：`qc-checklist-before-accepting-bulk-downwear`

**内容 / 运营**

- [ ] 实拍图替换 Hero / Capabilities 至少 3 张（需站长提供照片）
- [x] 邮件 SLA 摘要：`POST /api/inquiries/overdue-digest` + 后台按钮（见 `docs/ops/overdue-digest.md`）
- [ ] LinkedIn 按日历实际发布（日历已备好）

**验收**：案例页可被分享；询盘从提交到报价状态可追踪。

---

## 4. 内容主题池（引流优先）

### 高转化商业词落地

- low MOQ down jacket factory China  
- private label goose down jacket manufacturer  
- fashion puffer OEM for DTC brands  
- RDS ready down jacket factory  

### 决策教育词（养搜索 + AI 引用）

- how brands brief a down OEM  
- down jacket cost drivers for small brands  
- packing and shipping down jackets for export  
- QC checklist before accepting bulk downwear  

### 复用询盘真实问题

每收到 5 个重复问题 → 沉淀 1 条 FAQ 或 1 篇文章 → 内链回询盘。

---

## 5. 明确不做（二期边界）

- 完整多语言站（可先做关键页中英切换实验，不做全站）
- 重型 CRM（HubSpot 全量）——先用 KV 状态机够用再升级
- 在线支付 / 商城
- 大规模付费广告（先把自然转化跑通；小预算测试可另开）

---

## 6. 角色与节奏

| 角色 | 职责 |
|------|------|
| 站内工程 | 落地页、埋点、询盘增强、案例模块、后台状态 |
| 内容 / SEO | 周更文章、意图页文案、内链、GSC |
| 销售台（Yam） | 24h 响应、WhatsApp、状态回写、问题反馈给内容 |

**周节奏建议**

1. 周一：看 GSC/询盘来源，定本周 1 文 + 1 优化  
2. 周中：发文上线、内链检查  
3. 周五：询盘复盘（数量、质量、响应时长、内容缺口）

---

## 7. 与一期文档关系

- 一期 PRD：`docs/REQUIREMENTS.md`（站点骨架与 SEO 基座）  
- 二期本文：聚焦**增长与闭环**，不推翻一期架构  
- 商业承诺仍以站点内容模块为准（MOQ 50、样品费 150 累积退还等）

---

## 8. 立即下一步（建议马上开工）

1. Sprint 2.1：询盘来源追踪 + 成功页 + 统一 CTA  
2. 注册并验证 Search Console  
3. 写出首批 4 个意图落地页大纲并开工第 1 个  
4. 固化 Yam 的 24h 英文首回模板  

完成 2.1 后，网站才真正具备「可度量的获客闭环」；2.2/2.3 负责把流量与信任做厚。
