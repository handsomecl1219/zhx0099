const express = require('express');
const router = express.Router();
const pool = require('../db');

// 获取所有课时记录
router.get('/', async (req, res) => {
  try {
    const [attendances] = await pool.execute(
      'SELECT a.*, s.name as student_name FROM attendances a JOIN students s ON a.student_id = s.id'
    );
    res.json(attendances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 获取单个课时记录
router.get('/:id', async (req, res) => {
  try {
    const [attendances] = await pool.execute(
      'SELECT a.*, s.name as student_name FROM attendances a JOIN students s ON a.student_id = s.id WHERE a.id = ?',
      [req.params.id]
    );
    if (attendances.length === 0) {
      return res.status(404).json({ message: '未找到课时记录' });
    }
    res.json(attendances[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 创建新课时记录
router.post('/', async (req, res) => {
  try {
    const { student_id, class_date, hours = 1 } = req.body;
    if (!student_id || !class_date) {
      return res.status(400).json({ message: '学生ID和上课日期不能为空' });
    }
    // 检查学生是否存在
    const [students] = await pool.execute('SELECT * FROM students WHERE id = ?', [student_id]);
    if (students.length === 0) {
      return res.status(404).json({ message: '未找到该学生' });
    }
    // 创建课时记录
    const [result] = await pool.execute(
      'INSERT INTO attendances (student_id, class_date, hours) VALUES (?, ?, ?)',
      [student_id, class_date, hours]
    );
    // 更新学生已用课时
    await pool.execute(
      'UPDATE students SET used_hours = used_hours + ? WHERE id = ?',
      [hours, student_id]
    );
    res.status(201).json({
      id: result.insertId,
      student_id,
      class_date,
      hours,
      student_name: students[0].name
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 更新课时记录
router.patch('/:id', async (req, res) => {
  try {
    const { class_date, hours } = req.body;
    // 获取原记录
    const [oldAttendances] = await pool.execute('SELECT * FROM attendances WHERE id = ?', [req.params.id]);
    if (oldAttendances.length === 0) {
      return res.status(404).json({ message: '未找到课时记录' });
    }
    const oldAttendance = oldAttendances[0];
    // 计算课时变化
    const hoursChange = hours !== undefined ? (hours - oldAttendance.hours) : 0;
    // 更新记录
    await pool.execute(
      'UPDATE attendances SET class_date = ?, hours = ? WHERE id = ?',
      [class_date || oldAttendance.class_date, hours !== undefined ? hours : oldAttendance.hours, req.params.id]
    );
    // 如果课时有变化，更新学生已用课时
    if (hoursChange !== 0) {
      await pool.execute(
        'UPDATE students SET used_hours = used_hours + ? WHERE id = ?',
        [hoursChange, oldAttendance.student_id]
      );
    }
    // 获取更新后的记录
    const [updatedAttendances] = await pool.execute(
      'SELECT a.*, s.name as student_name FROM attendances a JOIN students s ON a.student_id = s.id WHERE a.id = ?',
      [req.params.id]
    );
    res.json(updatedAttendances[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 删除课时记录
router.delete('/:id', async (req, res) => {
  try {
    // 获取原记录
    const [oldAttendances] = await pool.execute('SELECT * FROM attendances WHERE id = ?', [req.params.id]);
    if (oldAttendances.length === 0) {
      return res.status(404).json({ message: '未找到课时记录' });
    }
    const oldAttendance = oldAttendances[0];
    // 删除记录
    await pool.execute('DELETE FROM attendances WHERE id = ?', [req.params.id]);
    // 更新学生已用课时
    await pool.execute(
      'UPDATE students SET used_hours = used_hours - ? WHERE id = ?',
      [oldAttendance.hours, oldAttendance.student_id]
    );
    res.json({ message: '课时记录删除成功' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;