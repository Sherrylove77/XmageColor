## 1. 架构设计

```mermaid
graph TB
    subgraph Frontend["前端层"]
        React["React + TypeScript"]
        Router["React Router"]
        State["Zustand 状态管理"]
        Tailwind["Tailwind CSS"]
    end
    
    subgraph Backend["后端层 (可选)"]
        Express["Express.js (如需要)"]
    end
    
    subgraph Data["数据层"]
        SupabaseAuth["Supabase Auth"]
        SupabaseDB["Supabase Database"]
    end
    
    React --> Router
    React --> State
    React --> Tailwind
    React --> SupabaseAuth
    React --> SupabaseDB
```

## 2. 技术描述

- **前端**: React@18 + TypeScript + Tailwind CSS@3 + Vite
- **初始化工具**: vite-init (react-express-ts 模板)
- **后端**: Supabase (提供 Auth 和 Database)
- **数据库**: Supabase (PostgreSQL)
- **状态管理**: Zustand
- **图标库**: Lucide React
- **路由**: React Router DOM

## 3. 路由定义

| 路由 | 页面组件 | 用途 |
|------|---------|------|
| / | HomePage | 首页 - 语言选择、课程概览 |
| /courses | CoursesPage | 课程页面 - 分级课程体系 |
| /learn | LearnPage | 学习中心 - 互动学习模块 |
| /progress | ProgressPage | 进度页面 - 学习数据统计 |
| /community | CommunityPage | 社区页面 - 交流互动 |
| /profile | ProfilePage | 个人中心 - 账户管理 |
| /login | LoginPage | 登录页面 |
| /register | RegisterPage | 注册页面 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    users ||--o{ learning_progress : has
    users ||--o{ achievements : has
    users ||--o{ community_posts : creates
    languages ||--o{ courses : has
    courses ||--o{ lessons : has
    courses ||--o{ learning_progress : tracks
    
    users {
        uuid id PK
        string email
        string username
        string avatar_url
        timestamp created_at
    }
    
    languages {
        uuid id PK
        string name
        string code
        string flag_emoji
        string description
    }
    
    courses {
        uuid id PK
        uuid language_id FK
        string title
        string description
        string level
        int lessons_count
        int duration
    }
    
    lessons {
        uuid id PK
        uuid course_id FK
        string title
        string type
        string content
        int order
    }
    
    learning_progress {
        uuid id PK
        uuid user_id FK
        uuid course_id FK
        int completed_lessons
        int total_words
        int study_minutes
        timestamp last_study
        json current_path
    }
    
    achievements {
        uuid id PK
        uuid user_id FK
        string name
        string description
        string icon
        timestamp unlocked_at
    }
    
    community_posts {
        uuid id PK
        uuid user_id FK
        string content
        int likes
        timestamp created_at
    }
```

### 4.2 数据定义语言 (模拟)

```sql
-- 用户表
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    username TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 语言表
CREATE TABLE languages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    code TEXT NOT NULL,
    flag_emoji TEXT,
    description TEXT
);

-- 课程表
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    language_id UUID NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    level TEXT NOT NULL,
    lessons_count INTEGER DEFAULT 0,
    duration INTEGER DEFAULT 0
);

-- 课程表
CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL,
    title TEXT NOT NULL,
    type TEXT NOT NULL,
    content JSONB,
    "order" INTEGER DEFAULT 0
);

-- 学习进度表
CREATE TABLE learning_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    course_id UUID,
    completed_lessons INTEGER DEFAULT 0,
    total_words INTEGER DEFAULT 0,
    study_minutes INTEGER DEFAULT 0,
    last_study TIMESTAMP,
    current_path JSONB
);

-- 成就表
CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    unlocked_at TIMESTAMP DEFAULT NOW()
);

-- 社区动态表
CREATE TABLE community_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    content TEXT NOT NULL,
    likes INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 启用行级安全
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE languages ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;

-- 权限策略
CREATE POLICY "Languages are viewable by everyone" ON languages FOR SELECT USING (true);
CREATE POLICY "Courses are viewable by everyone" ON courses FOR SELECT USING (true);
CREATE POLICY "Lessons are viewable by everyone" ON lessons FOR SELECT USING (true);
CREATE POLICY "Users can view their own data" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own data" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can view their own progress" ON learning_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their own progress" ON learning_progress FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can view their own achievements" ON achievements FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Community posts are viewable by everyone" ON community_posts FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create posts" ON community_posts FOR INSERT WITH CHECK (auth.uid() = user_id);
```

## 5. 状态管理设计

使用 Zustand 管理应用状态，包含以下 store:

- **Auth Store**: 用户认证状态、用户信息
- **Learning Store**: 当前学习语言、课程、进度
- **UI Store**: 全局 UI 状态（侧边栏、主题等）
