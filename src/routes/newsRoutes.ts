import { Router } from 'express';
import {
    getAllNews,
    createNews,
    updateNews,
    deleteNews
} from '../controllers/newsController';

export const router = Router();

router.get('/news', getAllNews);
router.post('/news', createNews);
router.put('/news/:id', updateNews);
router.delete('/news/:id', deleteNews);