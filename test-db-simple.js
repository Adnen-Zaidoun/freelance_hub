// Test database connection without specifying database
const mysql = require('mysql2/promise');

async function testConnection() {
  try {
    console.log('Testing basic MySQL connection...');
    
    // Connect without specifying database
    const connection = await mysql.createConnection({
      host: 'localhost',
      port: 3306,
      user: 'root',
      password: ''
    });
    
    console.log('✅ MySQL connection successful!');
    
    // Check available databases
    const [databases] = await connection.query('SHOW DATABASES');
    console.log('Available databases:');
    databases.forEach(db => console.log('  -', db.Database));
    
    // Check if freelance_app exists
    const freelanceAppExists = databases.some(db => db.Database === 'freelance_app');
    console.log('freelance_app exists:', freelanceAppExists);
    
    if (freelanceAppExists) {
      console.log('Switching to freelance_app database...');
      await connection.query('USE freelance_app');
      
      const [tables] = await connection.query('SHOW TABLES');
      console.log('Tables in freelance_app:');
      tables.forEach(table => console.log('  -', Object.values(table)[0]));
    }
    
    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    process.exit(1);
  }
}

testConnection();