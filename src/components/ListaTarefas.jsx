import { useState } from 'react';

export function ListaTarefas() {
  const [tarefas, setTarefas] = useState(['Aprender React', 'Criar API em Node']);
  const [novaTarefa, setNovaTarefa] = useState('');

  function handleAdicionar(e) {
    e.preventDefault();
    if (!novaTarefa.trim()) return;

    setTarefas([...tarefas, novaTarefa]);
    setNovaTarefa('');
  }

  function handleRemover(indexParaRemover) {
    const tarefasAtualizadas = tarefas.filter((_, index) => index !== indexParaRemover);
    setTarefas(tarefasAtualizadas);
  }

  return (
    <div>
      <h2>Gerenciador de Tarefas</h2>

      <form onSubmit={handleAdicionar}>
        <input 
          type="text" 
          placeholder="Nova tarefa..."
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      <ul>
        {tarefas.map((tarefa, index) => (
          <li key={index}>
            {tarefa}{' '}
            <button onClick={() => handleRemover(index)}>Remover</button>
          </li>
        ))}
      </ul>
    </div>
  );
}