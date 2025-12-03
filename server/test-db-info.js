import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

async function inspectDatabase() {
    console.log(`Connecting to database: ${process.env.DB_NAME}...`);

    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME
        });

        console.log('✅ Connected successfully!');

        // List tables
        const [tables] = await connection.query('SHOW TABLES');
        console.log('\nTables in database:');
        console.table(tables);

        // Check usuarios table
        try {
            const [columns] = await connection.query('DESCRIBE usuarios');
            console.log('\nColumns in "usuarios" table:');
            console.table(columns);
        } catch (err) {
            console.log('\n⚠️ Table "usuarios" not found or not accessible.');
        }

        await connection.end();
    } catch (error) {
        console.error('\n❌ Connection failed:', error.message);
        if (error.code === 'ER_BAD_DB_ERROR') {
            console.error(`Hint: The database "${process.env.DB_NAME}" does not exist.`);
        } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error('Hint: Check your password in .env');
        }
    }
}

inspectDatabase();
