import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const userListContent = `import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import type { User } from '../types/User';

interface UserListProps {
    onEdit: (user: User) => void;
}

const UserList = ({ onEdit }: UserListProps) => {
    const [users, setUsers] = useState<User[]>([]);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Erro ao buscar usuários', error);
        }
    };

    const handleDelete = async (id: number) => {
        if (confirm('Tem certeza que deseja excluir este usuário?')) {
            try {
                await api.delete(\`/users/\${id}\`);
                fetchUsers();
            } catch (error) {
                console.error('Erro ao excluir usuário', error);
                alert('Erro ao excluir usuário');
            }
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-slate-200">
                        <th className="p-4 font-semibold text-slate-600">Nome</th>
                        <th className="p-4 font-semibold text-slate-600">Email</th>
                        <th className="p-4 font-semibold text-slate-600">Telefone</th>
                        <th className="p-4 font-semibold text-slate-600">Cidade/UF</th>
                        <th className="p-4 font-semibold text-slate-600 text-right">Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, index) => (
                        <motion.tr 
                            key={user.idusuarios}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors group"
                        >
                            <td className="p-4">
                                <div className="font-medium text-slate-800">{user.nome}</div>
                            </td>
                            <td className="p-4 text-slate-600">{user.email}</td>
                            <td className="p-4 text-slate-600">{user.telefone}</td>
                            <td className="p-4 text-slate-600">
                                {user.cidade} - {user.estado}
                            </td>
                            <td className="p-4 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                        onClick={() => onEdit(user)}
                                        className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                        title="Editar"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                        </svg>
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(user.idusuarios!)}
                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                        title="Excluir"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                            </td>
                        </motion.tr>
                    ))}
                </tbody>
            </table>
            
            {users.length === 0 && (
                <div className="text-center py-12 text-slate-400">
                    Nenhum usuário cadastrado.
                </div>
            )}
        </div>
    );
};

export default UserList;
`;

fs.writeFileSync(path.join(__dirname, '../client/src/components/UserList.tsx'), userListContent);
console.log('Updated UserList.tsx');
