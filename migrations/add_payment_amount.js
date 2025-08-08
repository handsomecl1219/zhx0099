const pool = require('../src/db');

// 向students表添加payment_amount字段
async function addPaymentAmountField() {
  try {
    await pool.execute(
      'ALTER TABLE students ADD COLUMN payment_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00'
    );
    console.log('成功添加payment_amount字段到students表');
  } catch (error) {
    console.error('添加字段时出错:', error.message);
  } finally {
    // 关闭数据库连接
    process.exit(0);
  }
}

addPaymentAmountField();