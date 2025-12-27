// src/App.js (adaptado)
import React from 'react';
import { OBR } from '@owlbear-rodeo/sdk';  // Import da API
import Prancheta from './Prancheta';

function App() {
  const [mostrarPrancheta, setMostrarPrancheta] = React.useState(false);

  React.useEffect(() => {
    // Inicializar Owlbear
    OBR.onReady(() => {
      console.log('Extensão carregada no Owlbear');
      // Aqui você pode configurar listeners para eventos do jogo
    });
  }, []);

  const abrirPrancheta = async () => {
    // Use a API para abrir um popup ou painel
    await OBR.popover.open({
      id: 'prancheta-popup',
      url: '/prancheta.html',  // Página HTML separada para o popup
      height: 600,
      width: 800,
    });
    setMostrarPrancheta(true);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Daggerheart - Extensão Owlbear</h1>
      <button onClick={abrirPrancheta}>Abrir Prancheta</button>
      {/* Renderize a prancheta aqui se for um painel, ou use o popup */}
    </div>
  );
}

export default App;