export function CardUsuario({ nome, cargo, ativo }) {
  return (
    <div className="card">
      <h3>{nome}</h3>
      <p>Cargo: {cargo}</p>
      <p>Status: {ativo ? 'Ativo' : 'Inativo'}</p>
    </div>
  );
}