import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

// Carrega variáveis de ambiente se houver um arquivo .env
// dotenv.config();

async function testConnection() {
    console.log('Tentando conectar ao banco de dados...');

    try {
        // Configuração da conexão
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || 'Gabibi89*', // Sua senha aqui
            database: process.env.DB_NAME || 'formulario'
        });

        console.log('✅ Conexão bem-sucedida!');

        // Teste simples: buscar a versão do MySQL
        const [rows] = await connection.execute('SELECT VERSION() as version');
        console.log('Versão do MySQL:', (rows as any)[0].version);

        await connection.end();
    } catch (error) {
        console.error('❌ Erro ao conectar:', error);
    }
}

testConnection();
