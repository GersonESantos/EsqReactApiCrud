import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import type { User } from '../types/User';

interface UserFormProps {
    userToEdit?: User | null;
    onSuccess: () => void;
    onCancel: () => void;
}

const UserForm = ({ userToEdit, onSuccess, onCancel }: UserFormProps) => {
    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        telefone: '',
        sexo: '',
        data_nasc: '',
        senha: '',
        cidade: '',
        estado: '',
        endereco: ''
    });

    useEffect(() => {
        if (userToEdit) {
            setFormData({
                nome: userToEdit.nome,
                email: userToEdit.email,
                telefone: userToEdit.telefone,
                sexo: userToEdit.sexo,
                data_nasc: userToEdit.data_nasc ? userToEdit.data_nasc.split('T')[0] : '',
                senha: '', // Não preenchemos a senha por segurança/prática
                cidade: userToEdit.cidade,
                estado: userToEdit.estado,
                endereco: userToEdit.endereco || ''
            });
        }
    }, [userToEdit]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (userToEdit) {
                await api.put(`/users/${userToEdit.idusuarios}`, formData);
            } else {
                await api.post('/users', formData);
            }
            onSuccess();
        } catch (error) {
            console.error('Erro ao salvar usuário', error);
            alert('Erro ao salvar usuário');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
            >
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
                    <h2 className="text-2xl font-bold text-white">
                        {userToEdit ? 'Editar Usuário' : 'Novo Usuário'}
                    </h2>
                    <p className="text-indigo-100 text-sm mt-1">Preencha os dados abaixo para salvar.</p>
                </div>

                <div className="p-8">
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Nome</label>
                            <input
                                name="nome"
                                placeholder="Ex: João Silva"
                                value={formData.nome}
                                onChange={handleChange}
                                className="w-full border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Email</label>
                            <input
                                name="email"
                                type="email"
                                placeholder="Ex: joao@email.com"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Telefone</label>
                            <input
                                name="telefone"
                                placeholder="(00) 00000-0000"
                                value={formData.telefone}
                                onChange={handleChange}
                                className="w-full border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Sexo</label>
                            <select
                                name="sexo"
                                value={formData.sexo}
                                onChange={handleChange}
                                className="w-full border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
                            >
                                <option value="">Selecione</option>
                                <option value="Masculino">Masculino</option>
                                <option value="Feminino">Feminino</option>
                                <option value="Outro">Outro</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Data de Nascimento</label>
                            <input
                                name="data_nasc"
                                type="date"
                                value={formData.data_nasc}
                                onChange={handleChange}
                                className="w-full border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Senha</label>
                            <input
                                name="senha"
                                type="password"
                                placeholder="••••••••"
                                value={formData.senha}
                                onChange={handleChange}
                                className="w-full border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                required={!userToEdit}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Cidade</label>
                            <input
                                name="cidade"
                                placeholder="Ex: São Paulo"
                                value={formData.cidade}
                                onChange={handleChange}
                                className="w-full border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Estado</label>
                            <input
                                name="estado"
                                placeholder="Ex: SP"
                                value={formData.estado}
                                onChange={handleChange}
                                className="w-full border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium text-slate-700">Endereço</label>
                            <input
                                name="endereco"
                                placeholder="Rua, Número, Bairro"
                                value={formData.endereco}
                                onChange={handleChange}
                                className="w-full border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                            />
                        </div>

                        <div className="md:col-span-2 flex justify-end gap-3 mt-6 pt-6 border-t border-slate-100">
                            <button
                                type="button"
                                onClick={onCancel}
                                className="px-6 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="bg-indigo-600 text-white px-8 py-2.5 rounded-xl hover:bg-indigo-700 font-medium shadow-lg shadow-indigo-500/30 transition-all transform hover:-translate-y-0.5"
                            >
                                Salvar Usuário
                            </button>
                        </div>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default UserForm;
