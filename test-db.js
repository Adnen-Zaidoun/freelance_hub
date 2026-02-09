// Test database connection
const pool = require('./db');

async function testConnection() {
  try {
    console.log('Testing database connection...');
    const connection = await pool.getConnection();
    console.log('✅ Database connection successful!');
    
    // Test if database exists
    const [databases] = await connection.query('SHOW DATABASES');
    console.log('Available databases:', databases.map(db => db.Database));
    
    // Test if our database exists
    const [result] = await connection.query('SELECT DATABASE() as current_db');
    console.log('Current database:', result[0].current_db);
    
    // Test if users table exists
    const [tables] = await connection.query('SHOW TABLES');
    console.log('Available tables:', tables);
    
    connection.release();
    process.exit(0);
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
}

testConnection();