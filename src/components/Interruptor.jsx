import { useState } from 'react'; 

function Interruptor() {
  const [ligado, setLigado] = useState(false);

  return (
    <div>
      <p>O interruptor está: <strong>{ligado ? 'Ligado' : 'Desligado'}</strong></p>
      <button onClick={() => setLigado(!ligado)}>Alternar</button>
    </div>
  );
}

export default Interruptor;