const pool = require('./src/db');

async function checkPaymentDetails() {
  try {
    const [rows] = await pool.execute('SELECT * FROM payment_details');
    console.log('Payment details:', rows);
  } catch (error) {
    console.error('Error checking payment details:', error.message);
  }
}

checkPaymentDetails();