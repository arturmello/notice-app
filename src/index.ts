import express from 'express';
import dotenv from 'dotenv';
import { router as newsRoutes } from './routes/newsRoutes';
import { testConnection } from './database';

dotenv.config();

const app = express();
app.use(express.json());

app.use(newsRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Servidor rodando na porta ${PORT}');
    testConnection();
})
