import { Request, Response } from 'express';
import {
  getAllNewsService,
  createNewsService,
  updateNewsService,
  deleteNewsService
} from '../services/newsService';


//SELECT
export const getAllNews = async (req: Request, res: Response) => {
    try {
        const result = await getAllNewsService();
        res.status(200).json(result);
    } catch (error) {
        console.error('Erro ao buscar notícias:', error);
        res.status(500).json({ message: 'Erro ao buscar notícias.'});
    }
};

//INSERT
export const createNews = async (req: Request, res: Response) => {
    const { title, body } = req.body

    const result = await createNewsService(title, body);
    res.status(200).json({ message: 'Notícia criada com sucesso!', result });
};

//UPDATE
export const updateNews = async (req: Request, res: Response) => {
    const {id, title, body} = req.body

    const result = await updateNewsService(id, title, body);
    res.status(200).json({ message: 'Noticia atualizada com sucesso!', result });
};

//DELETE
export const deleteNews = async (req: Request, res: Response) => {
    const {id} = req.params;

    const result = await deleteNewsService(Number(id));
    res.status(200).json({ message: 'Noticia deletada com sucesso!', result});
}