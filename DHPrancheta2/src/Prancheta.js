import React, { useState, useEffect } from 'react';
import { OBR } from '@owlbear-rodeo/sdk';
import { dominios, classes, subclasses, ancestralidades, cartas } from './Data';

function Prancheta({ onClose}) {
  const [dominio1, setDominio1] = useState('');
  const [dominio2, setDominio2] = useState('');
  const [dominiosExtras, setDominiosExtras] = useState([]);
  const [multiclasse, setMulticlasse] = useState(0);
  const [classe, setClasse] = useState('');
  const [subclasse, setSubclasse] = useState('');
  const [nivel, setNivel] = useState(1);
  const [ancestralidade, setAncestralidade] = useState('');
  const [cartasAtivas, setCartasAtivas] = useState([]);
  const [recoilTotal, setRecoilTotal] = useState(0);
  const [jogadorId, setJogadorId] = useState('')

  // Atualizar domínios extras baseado em multiclasse
  useEffect(() => {
    setDominiosExtras(new Array(multiclasse).fill(''));
  }, [multiclasse]);

  // Filtrar cartas desbloqueadas
  const cartasDesbloqueadas = cartas.filter(carta =>
    (carta.dominio === dominio1 || carta.dominio === dominio2 || dominiosExtras.includes(carta.dominio)) &&
    carta.nivelMin <= nivel &&
    (carta.classe === classe || !carta.classe) &&
    (carta.ancestralidade === ancestralidade || !carta.ancestralidade)
  );

  // Mover carta para ativas e calcular recoil
  const moverParaAtivas = (carta) => {
    if (!cartasAtivas.find(c => c.id === carta.id)) {
      setCartasAtivas([...cartasAtivas, carta]);
      setRecoilTotal(recoilTotal + carta.recoil);
    }
  };

  // Remover carta de ativas
  const removerDeAtivas = (carta) => {
    setCartasAtivas(cartasAtivas.filter(c => c.id !== carta.id));
    setRecoilTotal(recoilTotal - carta.recoil);
  };

  return (
    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', width: '80%', maxHeight: '80%', overflowY: 'auto' }}>
      <button onClick={onClose} style={{ float: 'right' }}>Fechar</button>
      <h2>Prancheta de {jogadorId}</h2>

      {/* Seleção de Domínios */}
      <div>
        <label>Domínio 1:</label>
        <select value={dominio1} onChange={(e) => setDominio1(e.target.value)}>
          <option value="">Selecione</option>
          {dominios.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        <label>Domínio 2:</label>
        <select value={dominio2} onChange={(e) => setDominio2(e.target.value)}>
          <option value="">Selecione</option>
          {dominios.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        {dominiosExtras.map((_, i) => (
          <div key={i}>
            <label>Domínio Extra {i + 1}:</label>
            <select value={dominiosExtras[i]} onChange={(e) => {
              const newExtras = [...dominiosExtras];
              newExtras[i] = e.target.value;
              setDominiosExtras(newExtras);
            }}>
              <option value="">Selecione</option>
              {dominios.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        ))}
      </div>

      {/* Classe, Subclasse, Nível, Ancestralidade */}
      <div>
        <label>Classe:</label>
        <select value={classe} onChange={(e) => setClasse(e.target.value)}>
          <option value="">Selecione</option>
          {classes.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <label>Subclasse:</label>
        <select value={subclasse} onChange={(e) => setSubclasse(e.target.value)}>
          <option value="">Selecione</option>
          {subclasses[classe]?.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <label>Nível:</label>
        <input type="number" value={nivel} onChange={(e) => setNivel(Math.max(1, Math.min(20, e.target.value)))} min="1" max="20" />
        <label>Ancestralidade:</label>
        <select value={ancestralidade} onChange={(e) => setAncestralidade(e.target.value)}>
          <option value="">Selecione</option>
          {ancestralidades.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>

      {/* Multiclasse */}
      <div>
        <label>Multiclasse:</label>
        <input type="number" value={multiclasse} onChange={(e) => setMulticlasse(Math.max(0, Math.min(10, e.target.value)))} min="0" max="10" />
      </div>

      {/* Área da Prancheta */}
      <div>
        <h3>Cartas Desbloqueadas</h3>
        {cartasDesbloqueadas.map(carta => (
          <div key={carta.id} style={{ border: '1px solid #ccc', padding: '5px', margin: '5px', cursor: 'pointer' }} onClick={() => moverParaAtivas(carta)}>
            {carta.nome} (Domínio: {carta.dominio}, Recuo: {carta.recoil})
          </div>
        ))}
        <h3>Cartas Ativas</h3>
        {cartasAtivas.map(carta => (
          <div key={carta.id} style={{ border: '1px solid #ccc', padding: '5px', margin: '5px', cursor: 'pointer' }} onClick={() => removerDeAtivas(carta)}>
            {carta.nome} (Remover)
          </div>
        ))}
      </div>

      {/* Recuo */}
      <div><strong>Pontos de Recuo a Diminuir: {recoilTotal}</strong></div>
    </div>
  );
}

export default Prancheta;