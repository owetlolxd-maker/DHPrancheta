import React from 'react';
import ReactDOM from 'react-dom/client';
import Prancheta from './Prancheta';
import './index.css'; // Adicione um arquivo CSS básico se quiser estilos
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('prancheta-root') || document.getElementById('root'));
root.render(<Prancheta onClose={() => window.parent.postMessage('close', '*')} />);