import type { Request, Response } from 'express';
import pool from '../db.js';

export const getUsers = async (req: Request, res: Response) => {
    try {
        const [rows] = await pool.query('SELECT * FROM usuarios');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao buscar usuários' });
    }
};

export const createUser = async (req: Request, res: Response) => {
    const { nome, email, telefone, sexo, data_nasc, senha, cidade, estado, endereco } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO usuarios (nome, email, telefone, sexo, data_nasc, senha, cidade, estado, endereco) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [nome, email, telefone, sexo, data_nasc, senha, cidade, estado, endereco]
        );
        res.status(201).json({ id: (result as any).insertId, ...req.body });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao criar usuário' });
    }
};

export const updateUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { nome, email, telefone, sexo, data_nasc, senha, cidade, estado, endereco } = req.body;
    try {
        await pool.query(
            'UPDATE usuarios SET nome = ?, email = ?, telefone = ?, sexo = ?, data_nasc = ?, senha = ?, cidade = ?, estado = ?, endereco = ? WHERE idusuarios = ?',
            [nome, email, telefone, sexo, data_nasc, senha, cidade, estado, endereco, id]
        );
        res.json({ message: 'Usuário atualizado com sucesso' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao atualizar usuário' });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM usuarios WHERE idusuarios = ?', [id]);
        res.json({ message: 'Usuário excluído com sucesso' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao excluir usuário' });
    }
};
