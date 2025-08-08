const mysql = require('mysql2/promise');
require('dotenv').config();

// 创建数据库连接（不指定数据库名称）
async function createDbConnection() {
  return mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
  });
}

// 从db.js导入连接池（用于创建表）
const pool = require('./src/db');

// 创建数据库
async function createDatabase() {
  const connection = await createDbConnection();
  try {
    await connection.execute(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    console.log(`数据库 ${process.env.DB_NAME} 创建成功`);
  } catch (error) {
    console.error('创建数据库失败:', error.message);
  } finally {
    await connection.end();
  }
}

// 创建学生表
async function createStudentsTable() {
  const sql = `
    CREATE TABLE IF NOT EXISTS students (
      id INT AUTO_INCREMENT PRIMARY KEY,
      student_id VARCHAR(20) NOT NULL UNIQUE COMMENT '学员编号',
      name VARCHAR(50) NOT NULL COMMENT '学员姓名',
      total_hours DECIMAL(5,1) NOT NULL DEFAULT 0 COMMENT '总课时',
      used_hours DECIMAL(5,1) NOT NULL DEFAULT 0 COMMENT '已用课时',
      remaining_hours DECIMAL(5,1) GENERATED ALWAYS AS (total_hours - used_hours) STORED COMMENT '剩余课时',
      payment_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00 COMMENT '支付金额',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;
  try {
    await pool.execute(sql);
    console.log('学生表创建成功');
  } catch (error) {
    console.error('创建学生表失败:', error.message);
  }
}

// 创建用户表
async function createUsersTable() {
  const sql = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
      password VARCHAR(255) NOT NULL COMMENT '密码',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;
  try {
    await pool.execute(sql);
    console.log('用户表创建成功');
  } catch (error) {
    console.error('创建用户表失败:', error.message);
  }
}

// 添加默认用户
async function addDefaultUser() {
  try {
    // 检查用户是否已存在
    const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', ['zhx']);
    if (rows.length > 0) {
      console.log('默认用户已存在');
      return;
    }

    // 密码加密 (简单示例，实际应使用bcrypt等工具)
    const password = '123456'; // 实际应用中应该加密

    // 创建新用户
    await pool.execute('INSERT INTO users (username, password) VALUES (?, ?)', ['zhx', password]);
    console.log('默认用户创建成功: 用户名=zhx, 密码=123456');
  } catch (error) {
    console.error('创建默认用户失败:', error.message);
  }
}

// 创建课时记录表
async function createAttendancesTable() {
  const sql = `
    CREATE TABLE IF NOT EXISTS attendances (
      id INT AUTO_INCREMENT PRIMARY KEY,
      student_id INT NOT NULL COMMENT '学生ID',
      class_date DATE NOT NULL COMMENT '上课日期',
      hours DECIMAL(5,1) NOT NULL DEFAULT 1 COMMENT '课时数',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;
  try {
    await pool.execute(sql);
    console.log('课时记录表创建成功');
  } catch (error) {
    console.error('创建课时记录表失败:', error.message);
  }
}

// 初始化数据库
async function initDatabase() {
  await createDatabase();
  await createStudentsTable();
  await createAttendancesTable();
  await createUsersTable();
  await addDefaultUser();
  console.log('数据库初始化完成');
  process.exit();
}

initDatabase();