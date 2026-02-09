// Test with the exact database name
const mysql = require('mysql2/promise');

async function testConnection() {
  try {
    console.log('Testing with exact database name...');
    
    // Try connecting to the database with the dot
    const connection = await mysql.createConnection({
      host: 'localhost',
      port: 3306,
      user: 'root',
      password: '',
      database: 'freelance_app.'
    });
    
    console.log('✅ Connected to freelance_app. database!');
    
    const [tables] = await connection.query('SHOW TABLES');
    console.log('Tables:');
    tables.forEach(table => console.log('  -', Object.values(table)[0]));
    
    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    
    // Try without the dot
    try {
      console.log('Trying without dot...');
      const connection2 = await mysql.createConnection({
        host: 'localhost',
        port: 3306,
        user: 'root',
        password: '',
        database: 'freelance_app'
      });
      
      console.log('✅ Connected to freelance_app database!');
      await connection2.end();
    } catch (error2) {
      console.error('❌ Still failed:', error2.message);
    }
    
    process.exit(1);
  }
}

testConnection();