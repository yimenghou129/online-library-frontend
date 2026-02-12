# 线上个人图书馆

一个极简、有设计感的个人图书管理系统，用于记录、管理和回顾阅读过的书籍。

## 项目结构

```
online-library/
├── package.json          # 项目依赖配置
├── vite.config.js        # Vite 配置
├── tailwind.config.js    # Tailwind CSS 配置
├── postcss.config.js     # PostCSS 配置
├── index.html            # HTML 入口文件
├── src/
│   ├── main.jsx          # React 入口文件
│   ├── App.jsx           # 主应用组件
│   ├── index.css         # 全局样式
│   ├── data/
│   │   └── mockBooks.js  # Mock 数据
│   ├── utils/
│   │   └── storage.js    # localStorage 工具函数
│   ├── hooks/
│   │   └── useBooks.js   # 书籍数据管理 Hook
│   └── components/
│       ├── Header.jsx    # 顶部导航栏
│       ├── Sidebar.jsx   # 左侧边栏
│       ├── BookCard.jsx  # 书籍卡片
│       ├── BookGrid.jsx  # 书籍网格
│       └── BookDetail.jsx # 书籍详情抽屉
```

## 安装步骤

1. 安装依赖：
```bash
npm install
```

## 启动命令

开发模式：
```bash
npm run dev
```

构建生产版本：
```bash
npm run build
```

预览生产版本：
```bash
npm run preview
```

## 功能特性

### 已实现功能

- ✅ 书籍状态管理（想读/在读/已读）
- ✅ 搜索功能（书名、作者、标签、书评）
- ✅ 状态筛选（全部/想读/在读/读完）
- ✅ 分类筛选
- ✅ 标签筛选
- ✅ 星级评分（可点击修改）
- ✅ 书籍详情抽屉
- ✅ 新增书籍表单
- ✅ 编辑书籍信息
- ✅ 删除书籍功能
- ✅ 数据持久化（localStorage）
- ✅ 响应式设计

### 待实现功能

- ⏳ 阅读进度跟踪
- ⏳ 数据导入导出

## 技术栈

- **React 18** - UI 框架
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **localStorage** - 数据存储

## 设计理念

- 极简设计
- 白底中性色
- 轻阴影和圆角
- 类似 Notion / 设计师工具风格
- 无复杂动画和配色

## 数据存储

- **Supabase（推荐）**：若配置了环境变量，书籍与笔记会保存到 Supabase。
  1. 复制 `.env.example` 为 `.env`，填写 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`（在 Supabase 控制台 → Project Settings → API 中查看）。
  2. 在 Supabase SQL Editor 中执行 `supabase/schema.sql` 创建 `books` 表。
- **未配置时**：数据保存在浏览器 localStorage 中，键名为 `online-library-books`。

首次使用 Supabase 且表为空时，会自动插入内置的示例书籍。

## 浏览器支持

支持所有现代浏览器（Chrome、Firefox、Safari、Edge）。
