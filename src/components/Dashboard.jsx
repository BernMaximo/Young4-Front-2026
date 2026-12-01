import { useState, useEffect } from 'react';
import { fazerRequisicao } from '../services/api';

export function Dashboard({ onLogout }) {
  const [transacoes, setTransacoes] = useState([]);
  const [resumo, setResumo] = useState({ receitas: 0, despesas: 0, saldo: 0 });

  const [tipo, setTipo] = useState('Despesa');
  const [valor, setValor] = useState('');
  const [data, setData] = useState('');
  const [descricao, setDescricao] = useState('');

  async function carregarDados() {
    const lista = await fazerRequisicao('/transacoes');
    const dadosResumo = await fazerRequisicao('/transacoes/resumo-mensal?mes=11&ano=2026');
    setTransacoes(lista);
    setResumo(dadosResumo);
  }

  useEffect(() => {
    carregarDados();
  }, []);

  async function handleCriar(e) {
    e.preventDefault();

    await fazerRequisicao('/transacoes', 'POST', {
      tipo,
      valor: Number(valor),
      data,
      descricao
    });

    setValor('');
    setData('');
    setDescricao('');
    carregarDados();
  }

  async function handleExcluir(id) {
    await fazerRequisicao(`/transacoes/${id}`, 'DELETE');
    carregarDados();
  }

  return (
    <div>
      <div className="topo">
        <h2>Meu Financeiro</h2>
        <button className="btn-sair" onClick={onLogout}>Sair</button>
      </div>

      <div className="card-resumo">
        <div className="resumo-item">
          <span>Receitas</span>
          <strong className="verde">R$ {resumo.receitas.toFixed(2)}</strong>
        </div>
        <div className="resumo-item">
          <span>Despesas</span>
          <strong className="vermelho">R$ {resumo.despesas.toFixed(2)}</strong>
        </div>
        <div className="resumo-item">
          <span>Saldo</span>
          <strong>R$ {resumo.saldo.toFixed(2)}</strong>
        </div>
      </div>

      <h3>Novo Lançamento</h3>
      <form onSubmit={handleCriar}>
        <div className="linha-form">
          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="Despesa">Despesa</option>
            <option value="Receita">Receita</option>
          </select>
          <input
            type="number"
            placeholder="Valor (R$)"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
          />
          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
          />
        </div>
        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <button type="submit">Salvar</button>
      </form>

      <h3>Histórico</h3>
      <ul>
        {transacoes.map((item) => (
          <li key={item._id}>
            <div>
              <strong>{item.descricao || item.tipo}</strong>
              <small>{item.data.split('T')[0]} • {item.tipo}</small>
            </div>
            <div className="item-direita">
              <span className={item.tipo === 'Receita' ? 'verde' : 'vermelho'}>
                R$ {item.valor.toFixed(2)}
              </span>
              <button className="btn-excluir" onClick={() => handleExcluir(item._id)}>X</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}