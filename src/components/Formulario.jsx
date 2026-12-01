import { useState } from 'react';

export function Formulario() {
  const [nome, setNome] = useState('');
  
  function handleSubmit(event) {
    event.preventDefault();
    alert(`Usuário cadastrado: ${nome}`);
  }
  
  return (
    <form onSubmit={handleSubmit}>
    <input 
    type="text" 
    placeholder="Digite seu nome"
    value={nome}
    onChange={(e) => setNome(e.target.value)}
    />
    <button type="submit">Enviar</button>
    </form>
  );
}
