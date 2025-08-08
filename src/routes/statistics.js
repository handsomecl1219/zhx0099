const express = require('express');
const router = express.Router();
const pool = require('../db');

// 按月统计交费金额及明细
router.get('/monthly-payments', async (req, res) => {
  try {
    // 获取每月总金额
    const [monthlyTotals] = await pool.execute(
      `SELECT 
        DATE_FORMAT(MAKEDATE(YEAR(CURDATE()), 1) + INTERVAL (m-1) MONTH, '%Y-%m') AS month,
        COALESCE(SUM(amount), 0) AS total_payment
       FROM
        (SELECT 1 AS m UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6
         UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10 UNION SELECT 11 UNION SELECT 12) AS months
       LEFT JOIN payment_details pd ON DATE_FORMAT(pd.payment_date, '%Y-%m') = DATE_FORMAT(MAKEDATE(YEAR(CURDATE()), 1) + INTERVAL (m-1) MONTH, '%Y-%m')
       GROUP BY month
       ORDER BY month ASC`
    );

    // 获取每月明细
    const [paymentDetails] = await pool.execute(
      `SELECT 
        DATE_FORMAT(payment_date, '%Y-%m') AS month,
        s.name AS student_name,
        pd.amount
       FROM payment_details pd
       JOIN students s ON pd.student_id = s.student_id
       ORDER BY month ASC, student_name ASC`
    );

    // 合并数据
    const result = monthlyTotals.map(month => ({
      ...month,
      details: paymentDetails.filter(detail => detail.month === month.month)
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;