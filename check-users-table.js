const pool = require('./db');

async function checkUsersTable() {
  try {
    const connection = await pool.getConnection();
    const [structure] = await connection.query('DESCRIBE users');
    console.log('Users Table Structure:', structure);

    const [users] = await connection.query('SELECT COUNT(*) as count FROM users');
    console.log(`User Count: ${users[0].count}`);

    connection.release();
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

checkUsersTable();