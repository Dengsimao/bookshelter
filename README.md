# BookShelter - 个人书架管理应用

一个基于 React + TypeScript + TailwindCSS 的现代化个人书架管理应用，帮助你整理和管理阅读世界。

## ✨ 功能特性

### 📚 书籍管理
- **添加书籍**：支持书名、作者、封面图片、阅读进度、状态和标签
- **编辑书籍**：随时修改书籍信息和阅读进度
- **删除书籍**：带确认提示的安全删除

### 📊 状态管理
- **三种状态**：在读、已读、想读
- **Tab 切换**：快速筛选不同状态的书籍
- **全部视图**：查看所有书籍

### 🔍 搜索与筛选
- **智能搜索**：按书名、作者、标签模糊搜索
- **状态筛选**：快速筛选特定状态的书籍
- **实时过滤**：输入即时显示结果

### 👀 展示视图
- **网格视图**：美观的卡片式布局，展示封面和详细信息
- **列表视图**：紧凑的列表布局，突出文字信息
- **悬浮操作**：鼠标悬浮显示编辑/删除按钮

### 📖 在读横幅
- **首页展示**：顶部显示正在阅读的书籍（最多3本）
- **快速更新**：一键更新阅读进度（25%、50%、75%、100%）
- **进度可视化**：直观的进度条显示

### 📈 统计与快捷操作
- **底部统计栏**：显示总数、在读、已读、想读数量
- **快速添加**：底部浮动按钮快速添加新书
- **实时更新**：统计数据实时同步

### 💾 数据存储
- **本地存储**：使用 localStorage 保存数据
- **数据持久化**：刷新页面后数据不丢失
- **自动保存**：数据变更自动保存

## 🛠️ 技术栈

- **React 18** - 现代化的用户界面库
- **TypeScript** - 类型安全的 JavaScript
- **TailwindCSS** - 实用优先的 CSS 框架
- **Lucide React** - 精美的图标库
- **LocalStorage** - 本地数据存储

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 配置环境变量（Supabase 可选）
在项目根目录创建 `.env.local` 文件，填入：

```bash
REACT_APP_SUPABASE_URL=你的supabase项目URL
REACT_APP_SUPABASE_ANON_KEY=你的supabase anon key
```

如果不配置，将回退到控制台告警；但应用当前已改为使用 Supabase 作为数据源，请务必配置。

### 启动开发服务器
```bash
npm start
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动

### 构建生产版本
```bash
npm run build
```

## 📱 响应式设计

- **移动端**：单列布局，触摸友好的界面
- **平板端**：2-3列网格布局
- **桌面端**：4列网格布局，充分利用屏幕空间

## 🎨 UI 设计

- **现代简洁**：清爽的界面设计
- **圆角卡片**：柔和的视觉体验
- **渐变背景**：优雅的色彩搭配
- **动画效果**：流畅的交互动画
- **深色模式**：护眼的深色主题（可扩展）

## 📁 项目结构

```
src/
├── components/          # React 组件
│   ├── BookCard.tsx    # 书籍卡片组件
│   ├── BookForm.tsx    # 书籍表单组件
│   ├── DeleteConfirm.tsx # 删除确认组件
│   ├── ReadingBanner.tsx # 在读横幅组件
│   ├── SearchBar.tsx   # 搜索栏组件
│   ├── StatsBar.tsx    # 统计栏组件
│   ├── StatusTabs.tsx  # 状态标签组件
│   └── ViewToggle.tsx  # 视图切换组件
├── types/              # TypeScript 类型定义
│   └── index.ts
├── utils/              # 工具函数
│   ├── storage.ts      # 本地存储工具
│   └── helpers.ts      # 辅助函数
├── App.tsx             # 主应用组件
├── index.tsx           # 应用入口
└── index.css           # 全局样式
```

## 🔧 自定义配置

### 修改主题色彩
编辑 `tailwind.config.js` 中的 `colors` 配置：

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // 自定义主色调
      }
    }
  }
}
```

### 添加新功能
1. 在 `src/types/index.ts` 中定义新的类型
2. 在 `src/components/` 中创建新组件
3. 在 `src/utils/` 中添加工具函数
4. 在 `App.tsx` 中集成新功能

## 📝 数据结构

```typescript
interface Book {
  id: string;           // 唯一标识符
  title: string;        // 书名（必填）
  author: string;       // 作者（必填）
  cover?: string;       // 封面图片URL（可选）
  status: "READING" | "FINISHED" | "WISHLIST"; // 阅读状态
  progress: number;     // 阅读进度（0-100）
  tags: string[];       // 标签数组
}
```

## 🤝 贡献指南

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

- [React](https://reactjs.org/) - 用户界面库
- [TailwindCSS](https://tailwindcss.com/) - CSS 框架
- [Lucide](https://lucide.dev/) - 图标库
- [TypeScript](https://www.typescriptlang.org/) - 类型系统

---

**BookShelter** - 让阅读管理变得简单而优雅 📚✨

---

### 数据库表结构（Supabase）

创建 `books` 表（Postgres）：

```sql
create table if not exists public.books (
  id text primary key,
  title text not null,
  author text not null,
  cover text,
  status text check (status in ('READING','FINISHED','WISHLIST')) not null,
  progress int2 not null default 0,
  tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- 可选：为匿名访问配置行级策略（请根据需要设置 Auth 与 RLS）
-- 示例允许匿名读写（开发用，生产请加限制）：
alter table public.books enable row level security;
create policy "anon read" on public.books for select using (true);
create policy "anon insert" on public.books for insert with check (true);
create policy "anon update" on public.books for update using (true);
create policy "anon delete" on public.books for delete using (true);
```
