const express = require('express');
const router = express.Router();
const pool = require('../db');

// 登录路由
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // 查找用户
    const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
    if (rows.length === 0) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }

    const user = rows[0];

    // 验证密码 (注意：实际应用中应该使用bcrypt等工具加密密码)
    if (user.password !== password) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }

    // 简单的会话管理（实际应用中应该使用session或JWT）
    req.session.user = {
      id: user.id,
      username: user.username
    };
    req.session.user = {
  id: user.id,
  username: user.username
};
req.session.save();

    res.json({ message: '登录成功' });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

// 修改密码路由
router.post('/change-password', async (req, res) => {
  try {
    const { username, oldPassword, newPassword } = req.body;

    // 查找用户
    const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
    if (rows.length === 0) {
      return res.status(404).json({ message: '用户不存在' });
    }

    const user = rows[0];

    // 验证旧密码
    if (user.password !== oldPassword) {
      return res.status(401).json({ message: '旧密码错误' });
    }

    // 更新密码
    await pool.execute('UPDATE users SET password = ? WHERE id = ?', [newPassword, user.id]);

    res.json({ message: '密码修改成功' });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

module.exports = router;