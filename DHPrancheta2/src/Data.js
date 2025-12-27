// Dados mockados baseados em regras genéricas de Daggerheart (ajuste conforme o jogo real)
export const dominios = ['Natureza', 'Arcano', 'Guerra', 'Sombra', 'Luz', 'Trevas'];

export const classes = ['Guerreiro', 'Mago', 'Ladino', 'Clérigo'];

export const subclasses = {
  Guerreiro: ['Bárbaro', 'Cavaleiro'],
  Mago: ['Feiticeiro', 'Bruxo'],
  Ladino: ['Assassino', 'Explorador'],
  Clérigo: ['Paladino', 'Druida']
};

export const ancestralidades = ['Humano', 'Elfo', 'Anão', 'Orc'];

export const cartas = [
  { id: 1, nome: 'Cofre Arcano', dominio: 'Arcano', nivelMin: 1, recoil: 2, classe: '', ancestralidade: '' },
  { id: 2, nome: 'Espada de Guerra', dominio: 'Guerra', nivelMin: 1, recoil: 1, classe: 'Guerreiro', ancestralidade: '' },
  { id: 3, nome: 'Poção de Cura', dominio: 'Natureza', nivelMin: 2, recoil: 3, classe: '', ancestralidade: '' },
  { id: 4, nome: 'Traço Élfico', dominio: '', nivelMin: 1, recoil: 0, classe: '', ancestralidade: 'Elfo' },
  { id: 5, nome: 'Habilidade Mágica', dominio: 'Arcano', nivelMin: 3, recoil: 4, classe: 'Mago', ancestralidade: '' },
  // Adicione mais cartas conforme necessário
];