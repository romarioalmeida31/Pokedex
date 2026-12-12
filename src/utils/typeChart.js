// Tabela de efetividade dos tipos (regras atuais, com o tipo Fada).
// Para cada tipo de ATAQUE: contra quem causa 2×, ½× e 0×.
const CHART = {
  normal: { 2: [], 0.5: ['rock', 'steel'], 0: ['ghost'] },
  fire: {
    2: ['grass', 'ice', 'bug', 'steel'],
    0.5: ['fire', 'water', 'rock', 'dragon'],
    0: [],
  },
  water: {
    2: ['fire', 'ground', 'rock'],
    0.5: ['water', 'grass', 'dragon'],
    0: [],
  },
  electric: {
    2: ['water', 'flying'],
    0.5: ['electric', 'grass', 'dragon'],
    0: ['ground'],
  },
  grass: {
    2: ['water', 'ground', 'rock'],
    0.5: ['fire', 'grass', 'poison', 'flying', 'bug', 'dragon', 'steel'],
    0: [],
  },
  ice: {
    2: ['grass', 'ground', 'flying', 'dragon'],
    0.5: ['fire', 'water', 'ice', 'steel'],
    0: [],
  },
  fighting: {
    2: ['normal', 'ice', 'rock', 'dark', 'steel'],
    0.5: ['poison', 'flying', 'psychic', 'bug', 'fairy'],
    0: ['ghost'],
  },
  poison: {
    2: ['grass', 'fairy'],
    0.5: ['poison', 'ground', 'rock', 'ghost'],
    0: ['steel'],
  },
  ground: {
    2: ['fire', 'electric', 'poison', 'rock', 'steel'],
    0.5: ['grass', 'bug'],
    0: ['flying'],
  },
  flying: {
    2: ['grass', 'fighting', 'bug'],
    0.5: ['electric', 'rock', 'steel'],
    0: [],
  },
  psychic: {
    2: ['fighting', 'poison'],
    0.5: ['psychic', 'steel'],
    0: ['dark'],
  },
  bug: {
    2: ['grass', 'psychic', 'dark'],
    0.5: ['fire', 'fighting', 'poison', 'flying', 'ghost', 'steel', 'fairy'],
    0: [],
  },
  rock: {
    2: ['fire', 'ice', 'flying', 'bug'],
    0.5: ['fighting', 'ground', 'steel'],
    0: [],
  },
  ghost: { 2: ['psychic', 'ghost'], 0.5: ['dark'], 0: ['normal'] },
  dragon: { 2: ['dragon'], 0.5: ['steel'], 0: ['fairy'] },
  dark: {
    2: ['psychic', 'ghost'],
    0.5: ['fighting', 'dark', 'fairy'],
    0: [],
  },
  steel: {
    2: ['ice', 'rock', 'fairy'],
    0.5: ['fire', 'water', 'electric', 'steel'],
    0: [],
  },
  fairy: {
    2: ['fighting', 'dragon', 'dark'],
    0.5: ['fire', 'poison', 'steel'],
    0: [],
  },
};

const multiplier = (attack, defense) => {
  const row = CHART[attack];
  if (row[0].includes(defense)) return 0;
  if (row[2].includes(defense)) return 2;
  if (row[0.5].includes(defense)) return 0.5;
  return 1;
};

// Dano recebido por um Pokémon com os tipos dados, agrupado por multiplicador.
// Ex.: { 4: ['ice'], 2: [...], 0.5: [...], 0.25: [...], 0: [...] }
export function defensiveMatchups(types) {
  const groups = { 4: [], 2: [], 0.5: [], 0.25: [], 0: [] };
  for (const attack of Object.keys(CHART)) {
    const m = types.reduce((acc, t) => acc * multiplier(attack, t), 1);
    if (m !== 1) groups[m].push(attack);
  }
  return groups;
}
