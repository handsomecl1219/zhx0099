const express = require('express');
const router = express.Router();
const pool = require('../db');

// 获取所有学生
router.get('/', async (req, res) => {
  try {
    const [students] = await pool.execute('SELECT * FROM students');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 获取单个学生
router.get('/:id', async (req, res) => {
  try {
    const [students] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (students.length === 0) {
      return res.status(404).json({ message: '未找到学生' });
    }
    res.json(students[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 创建新学生
router.post('/', async (req, res) => {
  try {
    const { name, total_hours = 0, used_hours = 0, payment_amount = 0 } = req.body;
    if (!name) {
      return res.status(400).json({ message: '姓名不能为空' });
    }
    
    // 获取当前最大的学员编号
    const [maxResult] = await pool.execute('SELECT MAX(CAST(student_id AS UNSIGNED)) AS max_id FROM students');
    const maxId = maxResult[0].max_id || 0;
    const newStudentId = (maxId + 1).toString();
    
    const [result] = await pool.execute(
      'INSERT INTO students (student_id, name, total_hours, used_hours, payment_amount) VALUES (?, ?, ?, ?, ?)',
      [newStudentId, name, total_hours, used_hours, payment_amount]
    );

    // 记录缴费明细
    if (payment_amount > 0) {
      await pool.execute(
        'INSERT INTO payment_details (student_id, amount, payment_date) VALUES (?, ?, CURDATE())',
        [newStudentId, payment_amount]
      );
    }
    res.status(201).json({ id: result.insertId, student_id: newStudentId, name, total_hours, used_hours, payment_amount });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 更新学生信息
router.patch('/:id', async (req, res) => {
  try {
    const { name, total_hours, payment_amount } = req.body;
    const [students] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (students.length === 0) {
      return res.status(404).json({ message: '未找到学生' });
    }
    const student = students[0];
    const updatedName = name || student.name;
    const updatedTotalHours = total_hours !== undefined ? total_hours : student.total_hours;
    const updatedPaymentAmount = payment_amount !== undefined ? payment_amount : student.payment_amount;
    // 记录缴费明细（如果金额有变化且大于0）
    if (updatedPaymentAmount !== student.payment_amount && updatedPaymentAmount > 0) {
      await pool.execute(
        'INSERT INTO payment_details (student_id, amount, payment_date) VALUES (?, ?, CURDATE())',
        [student.student_id, updatedPaymentAmount - student.payment_amount]
      );
    }

    await pool.execute(
      'UPDATE students SET name = ?, total_hours = ?, payment_amount = ? WHERE id = ?',
      [updatedName, updatedTotalHours, updatedPaymentAmount, req.params.id]
    );
    res.json({ id: req.params.id, name: updatedName, total_hours: updatedTotalHours });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 删除学生
router.delete('/:id', async (req, res) => {
  try {
    // 先获取学生信息以获取student_id
    const [students] = await pool.execute('SELECT student_id FROM students WHERE id = ?', [req.params.id]);
    if (students.length === 0) {
      return res.status(404).json({ message: '未找到学生' });
    }
    const studentId = students[0].student_id;

    // 先删除相关的缴费记录
    await pool.execute('DELETE FROM payment_details WHERE student_id = ?', [studentId]);

    // 再删除学生
    const [result] = await pool.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: '未找到学生' });
    }
    res.json({ message: '学生删除成功' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;