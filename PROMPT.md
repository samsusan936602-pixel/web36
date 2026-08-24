# BarberVault — Codex 续工作提示词

## 项目上下文
你在 E:\web\web36 工作，这是一个 Barber & Salon Tools 独立电商站前端。
技术栈：Next.js 16.3 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand + lucide-react。
前端已完成（86个产品、8个分类、9个政策页、登录/注册/结账/购物车全部就绪），后端接口已预留。
完整交接文档见 `HANDOFF.md`。

## 永久规则（每个网站都必须遵循）
1. 低价引流品：每个网站必须有一个 $3.99-$6.99 的相关产品
2. 无社媒按钮：不放 Instagram/Facebook/Twitter/TikTok
3. 产品数最少70个，分类均匀
4. 产品图片必须与产品高度相关，不相关则删除+重新抓取
5. 退货政策全部7天（不是30天）
6. 支付方式用SVG图标，不用文字

## 当前已知问题（待修复）
1. 16个手动产品图片为品类相关但非精确实拍（workstation-mats和tool-organizers分类的手动产品）
2. travel-cases分类仅6个产品偏少
3. 公司信息为占位符（地址/电话/邮箱），部署前需替换
4. 后端API未实现（/api/auth/login, /api/auth/register, /api/checkout, /api/contact, /api/newsletter）

## 常用命令
```bash
npx next dev --port 3000       # 开发服务器
npx next build                 # 构建
node scripts/audit.mjs         # 29项审计
node scripts/check-count.mjs   # 分类计数
node scripts/fetch-v3.mjs      # 重新抓取Shopify产品
node scripts/fix-products.mjs  # 修复图片+变体
```

## 关键文件位置
- 站点配置+分类：src/config/site.ts
- 产品数据：src/lib/data/products.ts
- Zustand store：src/lib/store.ts
- 类型定义：src/lib/types.ts
- 全局样式：src/app/globals.css
- 政策页：src/app/policies/*/page.tsx
- 核心组件：src/components/layout/, src/components/product/, src/components/cart/, src/components/payment/

## 审计标准（29项全PASS）
- 无30-day引用
- 产品数≥70
- 低价品$3.99-$6.99
- 无社媒按钮
- 9个政策页存在
- Footer: Do Not Sell / Prop 65 / Cookie / Accessibility
- 7种支付SVG图标
- sitemap.ts + robots.txt + icon.svg
- next.config remotePatterns (cdn.shopify.com)
- 无demo/development/preview文字
- Cookie Banner "Got it"按钮
- CartDrawer + Header sticky
