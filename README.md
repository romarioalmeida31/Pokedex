# Pokedex

Pokédex dos 151 Pokémon da primeira geração, com busca, filtro por tipo e tela de detalhes.

## Tecnologias

React 19, Vite, CSS puro e [PokéAPI](https://pokeapi.co/).

## Como rodar

Requer Node 20 ou superior.

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:5173
npm run build    # gera a versão de produção em dist/
npm run lint     # ESLint
npm run format   # Prettier
```

## Funcionalidades

- Lista dos 151 Pokémon, carregados em paralelo, com barra de progresso, tratamento de erro e botão para tentar de novo.
- Os dados ficam em cache no `localStorage`, então as próximas visitas abrem na hora.
- Busca por nome (parcial) ou número (`25` ou `#025`).
- Filtro por tipo.
- Clique em um card para abrir os detalhes: descrição, categoria, altura, peso, habilidades e atributos base. Para navegar entre os Pokémon, use as setas na tela ou do teclado; `Esc` fecha.
- Textos em pt-BR: as descrições, categorias e habilidades que a PokéAPI só oferece em inglês foram traduzidas em `src/data/pt-BR.js` (traduções livres, não oficiais).
- Layout responsivo.

## Estrutura

```
src/
  App.jsx                    # página principal: filtros, grade e modal
  App.css                    # estilos
  main.jsx                   # ponto de entrada
  components/
    PokemonCard.jsx          # card da grade
    PokemonModal.jsx         # tela de detalhes (<dialog> nativo)
    TypeBadge.jsx            # etiqueta colorida do tipo
  hooks/
    usePokemon.js            # busca na PokéAPI (lista dos 151)
  utils/
    types.js                 # cores e nomes dos tipos, formatação
  data/
    pt-BR.js                 # traduções de descrições, categorias e habilidades
```
