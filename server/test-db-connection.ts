import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

async function testConnection() {
    console.log('Testing DB Connection...');
    console.log('Host:', process.env.DB_HOST);
    console.log('User:', process.env.DB_USER);
    console.log('Database:', process.env.DB_NAME);

    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });
        console.log('Successfully connected to database!');
        await connection.end();
    } catch (error: any) {
        console.error('Connection failed:', error.message);
        if (error.code) console.error('Error Code:', error.code);
    }
}

testConnection().catch(err => console.error('Top level error:', err));
