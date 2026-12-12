// Cadeias de evolução da 1ª geração (geradas a partir da PokéAPI).
// Pokémon sem evolução não aparecem aqui.
const CHAINS = [
  {
    id: 1,
    next: [
      { id: 2, how: 'Nv. 16', next: [{ id: 3, how: 'Nv. 32', next: [] }] },
    ],
  },
  {
    id: 4,
    next: [
      { id: 5, how: 'Nv. 16', next: [{ id: 6, how: 'Nv. 36', next: [] }] },
    ],
  },
  {
    id: 7,
    next: [
      { id: 8, how: 'Nv. 16', next: [{ id: 9, how: 'Nv. 36', next: [] }] },
    ],
  },
  {
    id: 10,
    next: [
      { id: 11, how: 'Nv. 7', next: [{ id: 12, how: 'Nv. 10', next: [] }] },
    ],
  },
  {
    id: 13,
    next: [
      { id: 14, how: 'Nv. 7', next: [{ id: 15, how: 'Nv. 10', next: [] }] },
    ],
  },
  {
    id: 16,
    next: [
      { id: 17, how: 'Nv. 18', next: [{ id: 18, how: 'Nv. 36', next: [] }] },
    ],
  },
  { id: 19, next: [{ id: 20, how: 'Nv. 20', next: [] }] },
  { id: 21, next: [{ id: 22, how: 'Nv. 20', next: [] }] },
  { id: 23, next: [{ id: 24, how: 'Nv. 22', next: [] }] },
  { id: 25, next: [{ id: 26, how: 'Pedra do Trovão', next: [] }] },
  { id: 27, next: [{ id: 28, how: 'Nv. 22', next: [] }] },
  {
    id: 29,
    next: [
      {
        id: 30,
        how: 'Nv. 16',
        next: [{ id: 31, how: 'Pedra da Lua', next: [] }],
      },
    ],
  },
  {
    id: 32,
    next: [
      {
        id: 33,
        how: 'Nv. 16',
        next: [{ id: 34, how: 'Pedra da Lua', next: [] }],
      },
    ],
  },
  { id: 35, next: [{ id: 36, how: 'Pedra da Lua', next: [] }] },
  { id: 37, next: [{ id: 38, how: 'Pedra do Fogo', next: [] }] },
  { id: 39, next: [{ id: 40, how: 'Pedra da Lua', next: [] }] },
  { id: 41, next: [{ id: 42, how: 'Nv. 22', next: [] }] },
  {
    id: 43,
    next: [
      {
        id: 44,
        how: 'Nv. 21',
        next: [{ id: 45, how: 'Pedra da Folha', next: [] }],
      },
    ],
  },
  { id: 46, next: [{ id: 47, how: 'Nv. 24', next: [] }] },
  { id: 48, next: [{ id: 49, how: 'Nv. 31', next: [] }] },
  { id: 50, next: [{ id: 51, how: 'Nv. 26', next: [] }] },
  { id: 52, next: [{ id: 53, how: 'Nv. 28', next: [] }] },
  { id: 54, next: [{ id: 55, how: 'Nv. 33', next: [] }] },
  { id: 56, next: [{ id: 57, how: 'Nv. 28', next: [] }] },
  { id: 58, next: [{ id: 59, how: 'Pedra do Fogo', next: [] }] },
  {
    id: 60,
    next: [
      {
        id: 61,
        how: 'Nv. 25',
        next: [{ id: 62, how: 'Pedra da Água', next: [] }],
      },
    ],
  },
  {
    id: 63,
    next: [
      { id: 64, how: 'Nv. 16', next: [{ id: 65, how: 'Troca', next: [] }] },
    ],
  },
  {
    id: 66,
    next: [
      { id: 67, how: 'Nv. 28', next: [{ id: 68, how: 'Troca', next: [] }] },
    ],
  },
  {
    id: 69,
    next: [
      {
        id: 70,
        how: 'Nv. 21',
        next: [{ id: 71, how: 'Pedra da Folha', next: [] }],
      },
    ],
  },
  { id: 72, next: [{ id: 73, how: 'Nv. 30', next: [] }] },
  {
    id: 74,
    next: [
      { id: 75, how: 'Nv. 25', next: [{ id: 76, how: 'Troca', next: [] }] },
    ],
  },
  { id: 77, next: [{ id: 78, how: 'Nv. 40', next: [] }] },
  { id: 79, next: [{ id: 80, how: 'Nv. 37', next: [] }] },
  { id: 81, next: [{ id: 82, how: 'Nv. 30', next: [] }] },
  { id: 84, next: [{ id: 85, how: 'Nv. 31', next: [] }] },
  { id: 86, next: [{ id: 87, how: 'Nv. 34', next: [] }] },
  { id: 88, next: [{ id: 89, how: 'Nv. 38', next: [] }] },
  { id: 90, next: [{ id: 91, how: 'Pedra da Água', next: [] }] },
  {
    id: 92,
    next: [
      { id: 93, how: 'Nv. 25', next: [{ id: 94, how: 'Troca', next: [] }] },
    ],
  },
  { id: 96, next: [{ id: 97, how: 'Nv. 26', next: [] }] },
  { id: 98, next: [{ id: 99, how: 'Nv. 28', next: [] }] },
  { id: 100, next: [{ id: 101, how: 'Nv. 30', next: [] }] },
  { id: 102, next: [{ id: 103, how: 'Pedra da Folha', next: [] }] },
  { id: 104, next: [{ id: 105, how: 'Nv. 28', next: [] }] },
  { id: 109, next: [{ id: 110, how: 'Nv. 35', next: [] }] },
  { id: 111, next: [{ id: 112, how: 'Nv. 42', next: [] }] },
  { id: 116, next: [{ id: 117, how: 'Nv. 32', next: [] }] },
  { id: 118, next: [{ id: 119, how: 'Nv. 33', next: [] }] },
  { id: 120, next: [{ id: 121, how: 'Pedra da Água', next: [] }] },
  { id: 129, next: [{ id: 130, how: 'Nv. 20', next: [] }] },
  {
    id: 133,
    next: [
      { id: 134, how: 'Pedra da Água', next: [] },
      { id: 135, how: 'Pedra do Trovão', next: [] },
      { id: 136, how: 'Pedra do Fogo', next: [] },
    ],
  },
  { id: 138, next: [{ id: 139, how: 'Nv. 40', next: [] }] },
  { id: 140, next: [{ id: 141, how: 'Nv. 40', next: [] }] },
  {
    id: 147,
    next: [
      { id: 148, how: 'Nv. 30', next: [{ id: 149, how: 'Nv. 55', next: [] }] },
    ],
  },
];

// id do Pokémon -> cadeia à qual ele pertence
export const CHAIN_BY_ID = {};
const index = (node, root) => {
  CHAIN_BY_ID[node.id] = root;
  node.next.forEach((n) => index(n, root));
};
CHAINS.forEach((root) => index(root, root));
