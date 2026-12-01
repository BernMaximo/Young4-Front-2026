import { useState } from 'react';
import { fazerRequisicao } from '../services/api';

export function Login({ onLoginSucesso }) {
  const [cpf, setCpf] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  async function handleLogin(e) {
    e.preventDefault();
    setErro('');

    try {
      const dados = await fazerRequisicao('/login', 'POST', { cpf, senha });
      localStorage.setItem('token', dados.token);
      onLoginSucesso();
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div className="login-box">
      <h2>Login de Cliente</h2>
      <p className="subtitulo">Entre com seu CPF e senha para continuar</p>

      {erro && <p className="erro">{erro}</p>}

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="CPF (somente números)"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}