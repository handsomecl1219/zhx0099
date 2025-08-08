const pool = require('./src/db');

async function createPaymentDetailsTable() {
  try {
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS payment_details (
        id INT AUTO_INCREMENT PRIMARY KEY,
        student_id VARCHAR(255) NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        payment_date DATE NOT NULL,
        FOREIGN KEY (student_id) REFERENCES students(student_id)
      )
    `);
    console.log('Payment details table created successfully');
  } catch (error) {
    console.error('Error creating payment details table:', error.message);
  }
}

createPaymentDetailsTable();