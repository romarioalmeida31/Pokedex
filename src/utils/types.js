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

const INK = '#120136';

// Luminância relativa (WCAG) de uma cor #rrggbb
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// Texto branco ou escuro, o que tiver mais contraste com a cor do tipo
const textOn = (bg) =>
  contrast(bg, '#ffffff') >= contrast(bg, INK) ? '#fff' : INK;

export const typeInfo = (type) => {
  const { color, label } = TYPES[type] ?? { color: '#999999', label: type };
  return { color, label, text: textOn(color) };
};

// Variáveis CSS usadas por cards, etiquetas e modal
export const typeStyle = (type) => {
  const { color, text } = typeInfo(type);
  return { '--type-color': color, '--type-text': text };
};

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

// Nomes que a PokéAPI escreve de forma técnica
const SPECIAL_NAMES = {
  'nidoran-f': 'Nidoran♀',
  'nidoran-m': 'Nidoran♂',
  farfetchd: "Farfetch'd",
  'mr-mime': 'Mr. Mime',
};

export const pokeName = (name) => SPECIAL_NAMES[name] ?? capitalize(name);
