const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const session = require('express-session');
const pool = require('./db');

// 加载环境变量
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// 中间件
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session 配置
app.use(session({
  secret: process.env.SESSION_SECRET || 'your_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 1天
  }
}));

// 设置静态文件目录
app.use(express.static(path.join(__dirname, '../public')));

// 设置视图引擎
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// 登录验证中间件
function isAuthenticated(req, res, next) {
  if (req.session.user) {
    return next();
  }
  res.redirect('/login');
}

// 路由
app.get('/', isAuthenticated, (req, res) => {
  res.render('index');
});

// 认证路由
app.use('/api/auth', require('./routes/auth'));

// 学生路由
app.use('/api/students', require('./routes/students'));

// 课时记录路由
app.use('/api/attendances', require('./routes/attendances'));

// 统计路由
app.use('/api/statistics', require('./routes/statistics'));

// 登录页面
app.get('/login', (req, res) => {
  res.render('login');
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});