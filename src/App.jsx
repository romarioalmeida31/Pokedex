import { useEffect, useMemo, useState } from 'react';
import PokemonCard from './components/PokemonCard';
import PokemonModal from './components/PokemonModal';
import WhoIsThat from './components/WhoIsThat';
import { useFavorites } from './hooks/useFavorites';
import { usePokemonList } from './hooks/usePokemon';
import { TYPES, pokeName } from './utils/types';

const viewFromHash = () => (location.hash === '#jogo' ? 'game' : 'dex');

export default function App() {
  const { status, data, loaded, total, retry } = usePokemonList();
  const { favorites, toggle: toggleFavorite } = useFavorites();
  const [view, setView] = useState(viewFromHash);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  // A aba atual fica na URL (#jogo), então sobrevive a um recarregamento
  useEffect(() => {
    const onHash = () => setView(viewFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const byId = useMemo(() => new Map(data.map((p) => [p.id, p])), [data]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase().replace(/^#/, '');
    return data.filter((p) => {
      if (onlyFavorites && !favorites.has(p.id)) return false;
      if (type && !p.types.includes(type)) return false;
      if (!term) return true;
      // número exato (ex.: "25", "#025") ou parte do nome
      if (/^\d+$/.test(term)) return p.id === Number(term);
      return (
        p.name.includes(term) || pokeName(p.name).toLowerCase().includes(term)
      );
    });
  }, [data, search, type, onlyFavorites, favorites]);

  // Só os tipos que aparecem na lista (a 1ª geração não tem Sombrio, etc.)
  const availableTypes = useMemo(() => {
    const present = new Set(data.flatMap((p) => p.types));
    return Object.entries(TYPES).filter(([key]) => present.has(key));
  }, [data]);

  // O selecionado pode estar fora do filtro (ex.: aberto pela evolução);
  // nesse caso as setas de anterior/próximo ficam desativadas.
  const selected = byId.get(selectedId) ?? null;
  const index = filtered.findIndex((p) => p.id === selectedId);
  const go = (step) => () => setSelectedId(filtered[index + step].id);

  return (
    <div className="app">
      <header className="app__header">
        <h1>Pokedex</h1>
        <nav className="tabs" aria-label="Seções">
          <a
            href="#"
            className="tabs__tab"
            aria-current={view === 'dex' ? 'page' : undefined}
          >
            Pokédex
          </a>
          <a
            href="#jogo"
            className="tabs__tab"
            aria-current={view === 'game' ? 'page' : undefined}
          >
            Quem é esse Pokémon?
          </a>
        </nav>

        {view === 'dex' && (
          <div className="filters">
            <input
              className="input"
              type="search"
              placeholder="Nome ou número"
              aria-label="Buscar por nome ou número"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="input"
              aria-label="Filtrar por tipo"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="">Todos os tipos</option>
              {availableTypes.map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
            <button
              type="button"
              className={`input toggle ${onlyFavorites ? 'toggle--on' : ''}`}
              aria-pressed={onlyFavorites}
              onClick={() => setOnlyFavorites((v) => !v)}
            >
              ❤ Favoritos ({favorites.size})
            </button>
          </div>
        )}
      </header>

      <main>
        {status === 'loading' && (
          <div className="status" role="status">
            <div className="pokeball-spinner" aria-hidden="true" />
            <p>
              Carregando Pokémon… {loaded}/{total}
            </p>
            <progress value={loaded} max={total} />
          </div>
        )}

        {status === 'error' && (
          <div className="status" role="alert">
            <p>Não foi possível carregar os Pokémon.</p>
            <button type="button" className="button" onClick={retry}>
              Tentar novamente
            </button>
          </div>
        )}

        {status === 'success' && view === 'game' && (
          <WhoIsThat pokemon={data} />
        )}

        {status === 'success' && view === 'dex' && (
          <>
            <p className="results-count" aria-live="polite">
              {filtered.length} de {total} Pokémon
            </p>
            {filtered.length === 0 ? (
              <p className="status">
                {onlyFavorites && favorites.size === 0
                  ? 'Você ainda não tem favoritos. Toque no ❤ de um card para adicionar.'
                  : 'Nenhum Pokémon encontrado.'}
              </p>
            ) : (
              <div className="poke-grid">
                {filtered.map((p) => (
                  <PokemonCard
                    key={p.id}
                    pokemon={p}
                    onSelect={(pk) => setSelectedId(pk.id)}
                    favorite={favorites.has(p.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="app__footer">
        Dados da <a href="https://pokeapi.co/">PokéAPI</a>
      </footer>

      <PokemonModal
        pokemon={view === 'dex' ? selected : null}
        byId={byId}
        onSelect={setSelectedId}
        onClose={() => setSelectedId(null)}
        onPrev={index > 0 ? go(-1) : null}
        onNext={index >= 0 && index < filtered.length - 1 ? go(1) : null}
        favorite={selected ? favorites.has(selected.id) : false}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}
