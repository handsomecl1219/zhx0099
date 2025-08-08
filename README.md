# 脑训练课程跟踪系统 - 后端部署指南

## 项目介绍
这是一个脑训练课程跟踪系统的后端服务，使用Express.js和MongoDB构建，提供学生管理、课程管理、课程记录和考勤管理等功能。

## 环境要求
- Node.js (v14.0.0或更高版本)
- MongoDB (本地安装或MongoDB Atlas账户)

## 部署步骤

### 1. 克隆项目
```bash
git clone <项目仓库URL>
cd brain-training-class-tracker
```

### 2. 安装依赖
```bash
npm install
```

### 3. 配置环境变量
复制`.env.example`文件并修改为`.env`，根据您的环境配置以下变量：
```
# 服务器配置
PORT=5000

# MongoDB 连接配置
MONGODB_URI=mongodb://localhost:27017/brain-training-class-tracker

# 其他配置
NODE_ENV=development
```

### 4. 启动服务器

#### 开发环境
```bash
npm run dev
```
此命令将使用nodemon启动服务器，代码更改时会自动重启。

#### 生产环境
```bash
npm start
```

## 生产环境部署建议

### 使用进程管理工具
推荐使用PM2来管理生产环境中的Node.js应用：
```bash
# 安装PM2
npm install -g pm2

# 使用PM2启动应用
pm start
# 或直接使用pm2启动
pm run dev
```

### 使用反向代理
建议在生产环境中使用Nginx作为反向代理，将请求转发到Node.js应用。

### 数据库考虑
- 对于生产环境，建议使用MongoDB Atlas等托管服务
- 确保数据库连接字符串安全存储，不要硬编码在代码中

## API文档
API端点列表:

### 学生管理
- GET /api/students - 获取所有学生
- GET /api/students/:id - 获取单个学生
- POST /api/students - 创建新学生
- PATCH /api/students/:id - 更新学生信息
- DELETE /api/students/:id - 删除学生

### 课程管理
- GET /api/courses - 获取所有课程
- GET /api/courses/:id - 获取单个课程
- POST /api/courses - 创建新课程
- PATCH /api/courses/:id - 更新课程信息
- DELETE /api/courses/:id - 删除课程

### 课程记录管理
- GET /api/course-records - 获取所有课程记录
- GET /api/course-records/:id - 获取单个课程记录
- POST /api/course-records - 创建新课程记录
- PATCH /api/course-records/:id - 更新课程记录
- DELETE /api/course-records/:id - 删除课程记录

### 考勤管理
- GET /api/attendances - 获取所有考勤记录
- GET /api/attendances/:id - 获取单个考勤记录
- POST /api/attendances - 创建新考勤记录
- PATCH /api/attendances/:id - 更新考勤记录
- DELETE /api/attendances/:id - 删除考勤记录

## 故障排除
- 确保MongoDB服务正在运行
- 检查.env文件中的配置是否正确
- 查看服务器日志以获取详细错误信息