# Pokedex

Pokédex dos 151 Pokémon da primeira geração, toda em português e com visual de console 16-bit: busca, filtros, favoritos, tela de detalhes com fraquezas e evoluções, e o jogo **"Quem é esse Pokémon?"**.

![Lista de Pokémon](docs/screenshots/pokedex.png)

## Tecnologias

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- CSS puro (sem biblioteca de componentes)
- Fontes [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) e [DotGothic16](https://fonts.google.com/specimen/DotGothic16)
- [PokéAPI](https://pokeapi.co/) para os dados dos Pokémon
- ESLint + Prettier

## Como rodar

Requer **Node 20 ou superior**.

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:5173
```

Outros comandos:

| Comando           | O que faz                             |
| ----------------- | ------------------------------------- |
| `npm run build`   | gera a versão de produção em `dist/`  |
| `npm run preview` | serve a versão de produção localmente |
| `npm run lint`    | verifica o código com ESLint          |
| `npm run format`  | formata o código com Prettier         |

## Funcionalidades

### Pokédex

- Lista dos 151 Pokémon, carregados em paralelo, com barra de progresso. Se a carga falhar, aparece um aviso com botão para tentar de novo.
- Busca por nome (parcial) ou número (`25` ou `#025`).
- Filtro por tipo.
- **Favoritos:** toque no ❤ do card ou do modal e use o botão "❤ Favoritos" para ver só eles.

| Filtro por tipo                                           | Favoritos                                             |
| --------------------------------------------------------- | ----------------------------------------------------- |
| ![Filtro por tipo Fogo](docs/screenshots/filtro-tipo.png) | ![Lista de favoritos](docs/screenshots/favoritos.png) |

### Tela de detalhes

Clique em um card para abrir:

- descrição e categoria (ex.: "Pokémon Rato");
- altura, peso e habilidades (incluindo a oculta);
- atributos base, com barras e total;
- **fraquezas e resistências** calculadas a partir dos dois tipos (4×, 2×, ½×, ¼× e imunidades);
- **cadeia de evolução**, com a condição de cada etapa (nível, pedra ou troca). Clique em uma evolução para ir até ela.

Para navegar entre os Pokémon, use as setas ‹ › ou as setas do teclado. `Esc` ou um clique fora fecham.

| Detalhes do Charizard                                                                     | Evolução com ramificações (Eevee)                                                                             |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/detalhes.png" alt="Tela de detalhes do Charizard" width="380"> | <img src="docs/screenshots/evolucao-fraquezas.png" alt="Fraquezas e cadeia de evolução da Eevee" width="380"> |

### Jogo "Quem é esse Pokémon?"

Fica na aba do topo, ou direto em `/#jogo`.

- Aparece a silhueta de um Pokémon e você escolhe entre 4 opções; depois da resposta, ele é revelado.
- Placar de acertos, sequência atual e recorde (o recorde fica salvo).
- O jogo não repete os últimos 30 Pokémon sorteados.
- No teclado, as teclas `1` a `4` respondem e `Enter` avança.

| Adivinhe pela silhueta                                                   | Resposta revelada                                                                              |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/jogo.png" alt="Silhueta no jogo" width="380"> | <img src="docs/screenshots/jogo-resposta.png" alt="Pokémon revelado após acertar" width="380"> |

### Visual

Estilo de console 16-bit, criado para o projeto:

- paleta limitada, fundo pontilhado (_dither_) e linhas de TV de tubo bem sutis;
- bordas de pixel com cantos "mordidos" e sombras duras, sem cantos arredondados;
- sprites em pixel art em escala inteira (1×, 2×, 3×), sem borrar;
- barras de atributos segmentadas e coração de pixel nos favoritos;
- a descrição aparece letra por letra, numa caixa de diálogo de RPG (clique para pular).

### Acessibilidade e layout

- Layout responsivo (2 colunas no celular).
- O texto das etiquetas de tipo é branco ou escuro, o que tiver mais contraste com a cor do tipo. Todos os 18 tipos passam do mínimo do WCAG AA (4.5:1).
- Navegação por teclado, foco visível e modal com o `<dialog>` nativo.
- As animações (incluindo a digitação da descrição) respeitam a opção "reduzir movimento" do sistema. O leitor de tela recebe a descrição inteira de uma vez.

| Lista no celular                                                            | Detalhes no celular                                                                                |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/celular.png" alt="Lista no celular" width="280"> | <img src="docs/screenshots/celular-detalhes.png" alt="Detalhes do Pikachu no celular" width="280"> |

## Dados

- **Da PokéAPI, ao vivo:** nome, tipos, imagens, altura, peso, habilidades e atributos.
- **Locais, em `src/data/`:**
  - `pt-BR.js`: descrições, categorias e nomes de habilidades traduzidos para o português. A PokéAPI só tem esses textos em inglês. As traduções são livres, não oficiais, e partem das descrições de Pokémon Red/Blue.
  - `evolutions.js`: cadeias de evolução, geradas a partir da PokéAPI e limitadas à 1ª geração. Pré-evoluções de gerações posteriores, como Pichu, ficam de fora.
- A tabela de tipos (`src/utils/typeChart.js`) segue as regras atuais, com o tipo Fada. Por isso alguns resultados diferem dos jogos originais de 1996.

### O que fica salvo no navegador (`localStorage`)

| Chave               | Conteúdo                                                      |
| ------------------- | ------------------------------------------------------------- |
| `pokedex:gen1:v1`   | cache da lista de Pokémon (as próximas visitas abrem na hora) |
| `pokedex:favorites` | ids dos favoritos                                             |
| `pokedex:quiz-best` | recorde de sequência do jogo                                  |

Para recarregar os dados da API, apague a chave `pokedex:gen1:v1` nas ferramentas do navegador (Application → Local Storage).

## Estrutura

```
src/
  App.jsx                    # página principal: abas, filtros, grade e modal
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
    usePokemon.js            # busca na PokéAPI e cache
    useTypewriter.js         # texto digitado letra por letra
    useFavorites.js          # favoritos salvos no localStorage
  utils/
    types.js                 # cores, nomes e contraste dos tipos; nomes de exibição
    typeChart.js             # tabela de efetividade dos tipos
  data/
    pt-BR.js                 # traduções de descrições, categorias e habilidades
    evolutions.js            # cadeias de evolução da 1ª geração
docs/screenshots/            # imagens usadas neste README
```

## Publicar

Versão publicada: **https://romarioalmeida31.github.io/Pokedex/**

`npm run build` gera um site estático em `dist/`, que pode ser publicado em qualquer hospedagem de sites estáticos (GitHub Pages, Vercel, Netlify, Cloudflare Pages…). O build usa caminhos relativos e o app só usa `#` na URL, então funciona em qualquer subcaminho sem configurar redirecionamentos.

Para atualizar o GitHub Pages, publique o conteúdo de `dist/` na branch `gh-pages`.

## Histórico

O projeto começou com Create React App e Material-UI e foi modernizado para Vite, React 19 e CSS puro. Nessa mudança ganhou a tela de detalhes, a tradução para o português, os favoritos, as evoluções, as fraquezas e o jogo.

---

Pokémon e seus nomes são marcas da Nintendo, Game Freak e Creatures Inc. Este é um projeto de estudo, sem fins comerciais.
