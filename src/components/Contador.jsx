import { useState } from 'react';

export function Contador() {
  const [numero, setNumero] = useState(0);

  return (
    <div>
      <p>Valor atual: {numero}</p>
      <button onClick={() => setNumero(numero + 1)}>Aumentar</button>
    </div>
  );
}