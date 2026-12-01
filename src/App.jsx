import { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';

export function App() {
  const [estaAutenticado, setEstaAutenticado] = useState(false);

  // Verifica se o token existe no localStorage ao carregar a aplicação
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setEstaAutenticado(true);
    }
  }, []);

  function handleLoginSucesso() {
    setEstaAutenticado(true);
  }

  function handleLogout() {
    localStorage.removeItem('token'); // Limpa a sessão local ao sair
    setEstaAutenticado(false);
  }

  return (
    <main>
      {estaAutenticado ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <Login onLoginSucesso={handleLoginSucesso} />
      )}
    </main>
  );
}

export default App;