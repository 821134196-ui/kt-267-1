# 托育早教婴幼儿照护记录与家园共育平台

面向托育早教机构的数字化照护记录与家园共育全栈应用。

## 项目结构

```
kt-267-1/
├── backend/                          # 后端服务（模块化单体 + Express + TS）
│   ├── prisma/                       # Prisma ORM 数据模型与迁移
│   └── src/
│       ├── common/                   # 共享基础设施（配置/中间件/工具）
│       └── modules/                  # 六大业务模块
│           ├── auth/                 # 权限管控模块
│           ├── archive/              # 档案模块
│           ├── care/                 # 照护记录模块
│           ├── health/               # 健康模块
│           ├── interaction/          # 家园互动模块
│           └── stats/                # 统计通知模块
├── frontend/                         # 前端 Monorepo (pnpm workspace)
│   ├── packages/
│   │   ├── shared-ui/                # 共享组件库
│   │   ├── teacher-admin/            # 教师端 SPA
│   │   ├── principal-admin/          # 园长端 SPA
│   │   └── parent-app/               # 家长端 SPA（移动优先）
│   └── mock/                         # MSW + 共享 mock 数据
└── .trae/documents/                  # PRD + 技术架构文档
```

## 用户角色

| 角色 | 核心功能 |
|------|----------|
| 园长 | 运营看板、园所管理、全量档案、公告发布、请假审批、统计报表 |
| 教师 | 照护快速录入、晨午检、健康提醒、喂药回执、家园相册、异常上报 |
| 家长 | 只读日报、健康档案、家园相册、请假接送、问卷、缴费占位 |

## 快速开始

详见各子目录 README。
