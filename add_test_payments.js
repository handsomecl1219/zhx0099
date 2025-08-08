const pool = require('./src/db');

async function addTestPayments() {
  try {
    // 先确保有学员数据
    const [students] = await pool.execute('SELECT * FROM students LIMIT 1');
    if (students.length === 0) {
      console.log('请先添加学员数据');
      return;
    }
    const studentId = students[0].student_id;

    // 添加测试缴费数据
    await pool.execute(
      'INSERT INTO payment_details (student_id, amount, payment_date) VALUES (?, ?, ?)',
      [studentId, 1000.00, '2025-08-01']
    );
    await pool.execute(
      'INSERT INTO payment_details (student_id, amount, payment_date) VALUES (?, ?, ?)',
      [studentId, 1500.00, '2025-08-15']
    );

    console.log('测试缴费数据添加成功');
  } catch (error) {
    console.error('添加测试缴费数据失败:', error.message);
  }
}

addTestPayments();