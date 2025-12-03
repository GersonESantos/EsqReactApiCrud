import { useState } from 'react';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import type { User } from './types/User';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEdit = (user: User) => {
    setUserToEdit(user);
    setIsFormOpen(true);
  };

  const handleCreate = () => {
    setUserToEdit(null);
    setIsFormOpen(true);
  };

  const handleSuccess = () => {
    setIsFormOpen(false);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-white/40 shadow-sm">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              Gerenciamento de Usuários
            </h1>
            <p className="text-slate-500 mt-1">Administre sua base de usuários com facilidade</p>
          </div>
          
          <button 
            onClick={handleCreate}
            className="btn-primary flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Novo Usuário
          </button>
        </div>

        {/* Main Content */}
        <div className="glass-card p-6">
          {isFormOpen ? (
            <div className="max-w-2xl mx-auto">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-800">
                  {userToEdit ? 'Editar Usuário' : 'Novo Usuário'}
                </h2>
                <button 
                  onClick={() => setIsFormOpen(false)}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  Cancelar
                </button>
              </div>
              <UserForm 
                userToEdit={userToEdit} 
                onSuccess={handleSuccess}
                onCancel={() => setIsFormOpen(false)}
              />
            </div>
          ) : (
            <UserList key={refreshKey} onEdit={handleEdit} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
