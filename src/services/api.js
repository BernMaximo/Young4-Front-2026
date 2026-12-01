const API_URL = 'http://localhost:3000/api';

export async function fazerRequisicao(endpoint, meotdo = 'GET', body = null) {
  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    method: meotdo,
    headers,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const resposta = await fetch(`${API_URL}${endpoint}`, config);
  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.error || 'Erro na requisição');
  }

  return dados;
}