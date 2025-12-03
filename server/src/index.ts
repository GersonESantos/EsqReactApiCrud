import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// dotenv.config();

import userRoutes from './routes/userRoutes.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/users', userRoutes);

app.get('/', (req, res) => {
    res.send('API do CRUD rodando!');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    // Keep process alive
    setInterval(() => { }, 10000);
});
