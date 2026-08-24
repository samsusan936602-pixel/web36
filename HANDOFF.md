# BarberVault — 交接文档

## 项目概述
- **项目名**: BarberVault
- **品类**: Barber & Salon Tools（理发师与沙龙工具）
- **技术栈**: Next.js 16.3 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand + lucide-react
- **路径**: E:\web\web36
- **状态**: 前端完成，后端接口预留，可部署

## 设计系统
| 项 | 值 |
|---|---|
| 主色 | `#1A1A2E` 深墨蓝 (ink) |
| 辅色 | `#E94560` 珊瑚红 (coral) |
| 点缀 | `#F5C518` 暖金 (gold) |
| 背景 | `#F4F1EC` 雾沫白 (mist) |
| 展示字体 | Familjen Grotesk |
| 正文字体 | Manrope |
| 风格 | 暗色Hero + 亮色内容区，Framer Motion动效 |

CSS变量定义在 `src/app/globals.css`，Tailwind theme映射在 `@theme inline` 块中。

## 目录结构
```
src/
├── app/
│   ├── layout.tsx              # 根布局（字体+Header+Footer+CartDrawer+CookieBanner+Toast）
│   ├── page.tsx                # 首页（8区段）
│   ├── globals.css             # 全局样式+CSS变量+keyframes
│   ├── icon.svg                # favicon
│   ├── sitemap.ts              # 自动生成sitemap
│   ├── shop/
│   │   ├── page.tsx            # Shop列表（分类筛选）
│   │   └── [category]/page.tsx # 分类页（SSG）
│   ├── product/
│   │   └── [slug]/page.tsx     # 产品详情（客户端，图片画廊+变体选择）
│   ├── cart/page.tsx           # 购物车页
│   ├── checkout/
│   │   ├── page.tsx            # 结账三步表单
│   │   └── confirmation/page.tsx # 订单确认
│   ├── auth/
│   │   ├── login/page.tsx      # 登录
│   │   └── register/page.tsx   # 注册（密码匹配验证）
│   ├── policies/               # 9个政策页
│   │   ├── shipping/
│   │   ├── returns/            # 7天退货
│   │   ├── refund/
│   │   ├── privacy/            # CCPA
│   │   ├── terms/              # JAMS仲裁+集体诉讼豁免+特拉华法
│   │   ├── warranty/           # 电子1年/非电子90天
│   │   ├── cookies/
│   │   ├── prop65/             # 加州Prop 65
│   │   └── accessibility/      # WCAG 2.1 AA
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   └── faq/page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # sticky, 分类下拉, Account链接, 购物车图标
│   │   ├── Footer.tsx          # 政策链接+Do Not Sell+Prop 65+无社媒
│   │   └── CookieBanner.tsx    # "Got it"单按钮
│   ├── product/
│   │   └── ProductCard.tsx     # hover动画+快速加购+第二张图hover
│   ├── cart/
│   │   └── CartDrawer.tsx      # 居中弹窗+免运费进度条
│   ├── payment/
│   │   └── PaymentIcons.tsx    # 7种SVG图标(Visa/MC/AmEx/PayPal/ApplePay/GooglePay/Discover)
│   └── ui/
│       └── ToastProvider.tsx   # Toast通知系统
├── config/
│   └── site.ts                 # 站点配置+8个分类定义+navLinks
├── lib/
│   ├── types.ts                # Product/Variant/CartItem类型
│   ├── utils.ts                # formatPrice/slugify/truncateText/calculateDiscount
│   ├── store.ts                # Zustand cart store (persist)
│   └── data/
│       └── products.ts         # 86个产品数据（自动生成）
└── scripts/
    ├── fetch-v3.mjs            # Shopify抓取脚本
    ├── cleanup-smart.mjs       # 智能清理无关产品
    ├── cleanup-final.mjs       # 重新分类
    ├── fix-products.mjs        # 修复图片+变体+补充产品
    ├── audit.mjs               # 29项审计脚本
    └── check-count.mjs         # 分类计数检查
```

## 产品数据
- **总数**: 86个产品
- **来源**: Shopify独立站(salonsdirect, suavecito, victorybarber, beardbrand, uppercutdeluxe, reuzel, honestamish, groominglounge, bombayhair)
- **分类分布**:
  - tool-holders: 17
  - capes-aprons: 14
  - clipper-guards: 13
  - tool-organizers: 10
  - clip-boxes: 10
  - disinfection-trays: 8
  - workstation-mats: 8
  - travel-cases: 6
- **低价引流品**: $3.99 (Old E Hair Gripper - 2 Pack, Suavecito)
- **每产品**: 2+张图片(Shopify CDN), 3个变体(部分unavailable), 描述完整
- **已知限制**: 16个手动添加的产品使用品类相关的Shopify CDN图片(非精确产品实拍)

## 合规清单 (29/29 PASS)
1. 退货7天（非30天）— 全站无"30-day"
2. 保修：电子1年 / 非电子90天
3. Terms: JAMS仲裁 + 集体诉讼豁免 + 特拉华法
4. CCPA: 知情权/删除权/选择退出权/非歧视权
5. Footer: Do Not Sell My Info | Prop 65 | Cookie Policy | Accessibility
6. 9个政策页全存在
7. 支付方式：7种SVG图标（无文字）
8. 无社媒按钮
9. 无demo/development/preview文字
10. Cookie Banner: "Got it"单按钮

## 后端接口预留
前端表单提交处已标注API endpoint：
- `POST /api/auth/login` — 登录
- `POST /api/auth/register` — 注册
- `POST /api/contact` — 联系表单
- `POST /api/checkout` — 结账（需实现）
- `POST /api/newsletter` — 订阅

## 待部署替换的占位信息
- [ ] 公司注册名和地址（当前：1207 Orange Street, Wilmington, DE 19801）
- [ ] 支付网关API密钥（Stripe/PayPal）
- [ ] 邮件服务配置（SMTP）
- [ ] Google Analytics ID
- [ ] Facebook Pixel ID
- [ ] 域名DNS指向（barbervault.com）
- [ ] SSL证书
- [ ] 客服电话和邮箱（当前：support@barbervault.com / +1-800-555-0142）
- [ ] 社交媒体账号链接（当前无社媒，按需添加）

## 永久规则（每个网站都必须遵循）
1. **低价引流品**: 每个网站必须有一个 $3.99-$6.99 的相关产品
2. **无社媒按钮**: 不放Instagram/Facebook/Twitter/TikTok等社媒按钮
3. **产品数**: 最少70个，分类均匀分配
4. **产品图片**: 必须与产品信息高度相关，不相关则删除+重新抓取
5. **退货政策**: 全部7天（不是30天）
6. **支付图标**: 用SVG图标，不用文字

## 常用命令
```bash
# 开发
npx next dev --port 3000

# 构建
npx next build

# 审计
node scripts/audit.mjs

# 分类计数
node scripts/check-count.mjs

# 重新抓取产品
node scripts/fetch-v3.mjs

# 清理无关产品
node scripts/cleanup-smart.mjs

# 修复图片+变体
node scripts/fix-products.mjs
```

## 已知问题
1. 16个手动产品图片为品类相关但非精确实拍
2. travel-cases分类6个产品偏少
3. 部分产品变体名称为通用"Standard/Professional/Deluxe"（源站无变体时自动生成）
4. 公司信息为占位符，部署前需替换
