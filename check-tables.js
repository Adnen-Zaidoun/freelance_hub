const pool = require('./db');

async function checkTables() {
  try {
    const connection = await pool.getConnection();
    const [tables] = await connection.query('SHOW TABLES');
    console.log('Current tables:', tables);

    if (tables.length === 0) {
      console.log('Initializing database schema...');
      const createTableSQL = `
        CREATE TABLE users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL,
          role ENUM('freelancer', 'client') NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `;
      await connection.query(createTableSQL);
      console.log('Database initialized.');
    } else {
      console.log('Database already initialized.');
    }

    // Optional: Log/Check Schema
    // const [structure] = await connection.query('DESCRIBE users');
    // console.log('Users Schema:', structure);

    connection.release();
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

checkTables();