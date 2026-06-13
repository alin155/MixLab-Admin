# MixLab - 视频素材管理系统

## 项目概览

MixLab 是一个面向教育培训行业的视频素材管理系统，运行在 NAS Docker 上，负责公共素材库管理、视频预处理（ASR转写、封面生成）、搜索索引发布、剪辑师用户管理。

## 技术栈

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **UI**: React 19 + shadcn/ui + Tailwind CSS 4
- **Icons**: Lucide Icons
- **Package Manager**: pnpm

## 构建和测试命令

```bash
pnpm install          # 安装依赖
pnpm run dev          # 开发服务器 (端口 5000)
pnpm run build        # 生产构建
pnpm run start        # 生产启动
pnpm run lint         # ESLint 检查
pnpm ts-check         # TypeScript 类型检查
```

## 目录结构

```
src/
├── app/
│   ├── admin/                    # 管理端页面
│   │   ├── layout.tsx           # 管理端布局（侧边栏+顶栏）
│   │   ├── dashboard/           # 仪表盘
│   │   ├── videos/              # 原视频管理
│   │   ├── preprocess/          # 预处理监控
│   │   ├── settings/            # 系统设置
│   │   ├── users/               # 剪辑师管理
│   │   └── doctor/              # 系统诊断
│   └── api/
│       └── admin/               # 管理端 API
│           ├── library/status/  # 素材库状态
│           ├── dashboard/metrics/ # 仪表盘指标
│           ├── source-videos/   # 原视频 CRUD
│           ├── settings/config/ # 配置管理
│           ├── preprocess/jobs/ # 预处理任务
│           ├── users/           # 剪辑师用户管理
│           └── doctor/          # 系统诊断
├── components/
│   ├── admin/                   # 管理端布局组件
│   └── ui/                      # shadcn/ui 组件
└── lib/                         # 工具库
```

## API 接口清单

### 管理端 (12个)
- GET /api/admin/library/status - 素材库状态统计
- GET /api/admin/dashboard/metrics - 仪表盘指标
- GET /api/admin/source-videos - 原视频列表
- GET /api/admin/source-videos/[id] - 原视频详情
- POST /api/admin/source-videos/[id]/queue - 单条入队
- POST /api/admin/source-videos/[id]/retry - 单条重试
- GET /api/admin/settings/config - 读取配置
- PATCH /api/admin/settings/config - 保存配置
- GET /api/admin/users - 剪辑师用户列表
- POST /api/admin/users/[id]/approve - 通过审核
- POST /api/admin/users/[id]/disable - 禁用用户
- GET /api/admin/preprocess/jobs - 预处理任务列表
- GET /api/admin/doctor - Doctor 报告
- POST /api/admin/doctor - 运行 Doctor

## 设计规范

详见 DESIGN.md：企业风，品牌蓝 #2F6BFF，背景 #F6F8FB，安静可信、低噪音、高信息密度。

## 代码风格

- 使用 'use client' 标记客户端组件
- 所有函数参数必须标注类型
- 路由参数使用 `params: Promise<{ id: string }>` (Next.js 16)
- API 响应格式：`{ ok, data?, error_code?, message? }`
