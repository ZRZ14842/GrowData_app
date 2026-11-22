# GrowData

农业生长数据管理与分析系统 —— 以番茄温室为场景的 21 天个人应用开发项目。

## 项目目标

将零散的作物生长记录转化为可查询、可分析、可辅助决策的数据，最终交付一个能运行、能展示的 Web 应用。项目为纯应用开发，不涉及物联网硬件。

## 技术栈

| 层次 | 技术 |
| --- | --- |
| 前端 | HTML / CSS / JavaScript / ECharts |
| 后端 | Python / Flask |
| 数据分析 | Pandas / NumPy |
| 数据库 | MySQL |
| 版本管理 | Git |

## 目录结构

```
GrowData/
├── docs/                      # 项目文档
│   ├── project_requirements.md  # 需求说明、功能、路线、验收标准
│   ├── database_design.md       # 三张核心表设计与建表 SQL
│   └── data_sources.md          # 数据来源、示意数据、质量示例
├── data/
│   ├── raw/                     # 原始数据（CSV，被 .gitignore 忽略）
│   ├── processed/               # 处理后数据
│   └── test/                    # 测试数据
├── backend/                     # Flask 后端
├── frontend/                    # 原生前端页面
├── scripts/                     # 数据导入、分析脚本
├── tests/                       # 测试
└── README.md
```

## 功能模块

1. 数据总览仪表盘
2. 生长数据记录
3. 数据分析（Pandas）
4. 种植批次管理
5. 数据质量与异常提示

## 开发进度

> 21 天为参考路线，非硬性期限。按自身节奏推进，以需求文档中的验收标准为准。

- [x] 项目初始化：目录结构、`.gitignore`、Git 仓库与首次提交
- [x] 项目文档：需求说明、数据库设计、数据来源
- [x] 第一阶段 Day2：仪表盘页面（HTML 骨架 + CSS Grid 布局 + JS 静态数据填充）
- [x] UI 美化：unslop 抛光 + 设计令牌（`docs/design_system.md`）
- [x] 第一阶段 Day4：ECharts 生长趋势图（按趋势着色：涨绿 / 平黄 / 跌红）
- [x] 第一阶段 Day3：生长记录表格与筛选（阶段 / 日期区间 / 最低株高；state 驱动 + 空状态 + 卡片联动；数据抽为 data.js 与图表同源）
- [ ] 第一阶段剩余（Day 1）：页面结构确认
- [ ] 第二阶段（Day 5～8）：MySQL 建表、Flask 连接、查询与增删改
- [ ] 第三阶段（Day 9～12）：批次管理、关联、筛选分页、CSV 导入
- [ ] 第四阶段（Day 13～17）：统计、趋势、环境分析、质量检测、可视化
- [ ] 第五阶段（Day 18～21）：UI 完善、修复、文档、演示

详见 `docs/project_requirements.md` 的 21 天路线与验收标准。
