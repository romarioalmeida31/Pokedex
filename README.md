# Pokedex

Pokédex dos 151 Pokémon da primeira geração, com busca, filtros, favoritos, tela de detalhes e o jogo "Quem é esse Pokémon?".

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
- Filtro por tipo e por favoritos.
- Favoritos: toque no ❤ do card ou do modal; ficam salvos no navegador.
- Clique em um card para abrir os detalhes: descrição, categoria, altura, peso, habilidades, atributos base, fraquezas e resistências (incluindo 4×, ¼× e imunidades) e a cadeia de evolução com a condição de cada etapa (nível, pedra ou troca). Clique em uma evolução para ir até ela. Para navegar entre os Pokémon, use as setas na tela ou do teclado; `Esc` fecha.
- Textos em pt-BR: as descrições, categorias e habilidades que a PokéAPI só oferece em inglês foram traduzidas em `src/data/pt-BR.js` (traduções livres, não oficiais).
- Jogo **Quem é esse Pokémon?** (aba `#jogo`): adivinhe pela silhueta entre 4 opções, com placar, sequência e recorde salvo. Teclas 1–4 respondem e Enter avança.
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
    EvolutionChain.jsx       # cadeia de evolução no modal
    TypeMatchups.jsx         # fraquezas e resistências no modal
    FavoriteButton.jsx       # botão de coração
    TypeBadge.jsx            # etiqueta colorida do tipo
    WhoIsThat.jsx            # jogo "Quem é esse Pokémon?"
  hooks/
    usePokemon.js            # busca na PokéAPI (lista dos 151)
    useFavorites.js          # favoritos salvos no localStorage
  utils/
    types.js                 # cores e nomes dos tipos, formatação
    typeChart.js             # tabela de efetividade dos tipos
  data/
    pt-BR.js                 # traduções de descrições, categorias e habilidades
    evolutions.js            # cadeias de evolução da 1ª geração
```
