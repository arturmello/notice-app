import { db } from '../database';

//SELECT
export const getAllNewsService = async () => {
    const [rows] = await db.query('SELECT * FROM news');
    return rows;
}

//INSERT
export const createNewsService = async (title: string, body: string) => {
    const [result] = await db.query(
        'INSERT INTO news (title, body) VALUES (?, ?)',
        [title, body]
    );
    return result;
}

// UPDATE
export const updateNewsService = async (id: number, title: string, body: string) => {
    const [result] = await db.query(
        'UPDATE news SET title = ?, body = ? WHERE id = ?', [title, body, id]
    );
    return result;
}

//DELETE
export const deleteNewsService = async (id: number) => {
    const [result] = await db.query(
        'DELETE FROM news WHERE id = ?', [id]
    );
    return result
}