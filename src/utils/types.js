// Cor principal e rótulo em português de cada tipo
export const TYPES = {
  normal: { color: '#a8a77a', label: 'Normal' },
  fire: { color: '#ee8130', label: 'Fogo' },
  water: { color: '#6390f0', label: 'Água' },
  electric: { color: '#f7d02c', label: 'Elétrico' },
  grass: { color: '#7ac74c', label: 'Planta' },
  ice: { color: '#96d9d6', label: 'Gelo' },
  fighting: { color: '#c22e28', label: 'Lutador' },
  poison: { color: '#a33ea1', label: 'Venenoso' },
  ground: { color: '#e2bf65', label: 'Terrestre' },
  flying: { color: '#a98ff3', label: 'Voador' },
  psychic: { color: '#f95587', label: 'Psíquico' },
  bug: { color: '#a6b91a', label: 'Inseto' },
  rock: { color: '#b6a136', label: 'Pedra' },
  ghost: { color: '#735797', label: 'Fantasma' },
  dragon: { color: '#6f35fc', label: 'Dragão' },
  dark: { color: '#705746', label: 'Sombrio' },
  steel: { color: '#b7b7ce', label: 'Aço' },
  fairy: { color: '#d685ad', label: 'Fada' },
};

const FALLBACK = { color: '#999', label: '?' };

export const typeInfo = (type) => TYPES[type] ?? { ...FALLBACK, label: type };

export const STAT_LABELS = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Atq. Esp.',
  'special-defense': 'Def. Esp.',
  speed: 'Velocidade',
};

export const formatId = (id) => `#${String(id).padStart(3, '0')}`;

export const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
