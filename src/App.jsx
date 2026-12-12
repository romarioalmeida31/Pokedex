import { useMemo, useState } from 'react';
import PokemonCard from './components/PokemonCard';
import PokemonModal from './components/PokemonModal';
import { usePokemonList } from './hooks/usePokemon';
import { TYPES } from './utils/types';

export default function App() {
  const { status, data, loaded, total, retry } = usePokemonList();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase().replace(/^#/, '');
    return data.filter((p) => {
      if (type && !p.types.includes(type)) return false;
      if (!term) return true;
      // número exato (ex.: "25", "#025") ou parte do nome
      if (/^\d+$/.test(term)) return p.id === Number(term);
      return p.name.includes(term);
    });
  }, [data, search, type]);

  // Só os tipos que aparecem na lista (a 1ª geração não tem Sombrio, etc.)
  const availableTypes = useMemo(() => {
    const present = new Set(data.flatMap((p) => p.types));
    return Object.entries(TYPES).filter(([key]) => present.has(key));
  }, [data]);

  const index = filtered.findIndex((p) => p.id === selectedId);
  const selected = index >= 0 ? filtered[index] : null;
  const go = (step) => () => setSelectedId(filtered[index + step].id);

  return (
    <div className="app">
      <header className="app__header">
        <h1>Pokedex</h1>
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
        </div>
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

        {status === 'success' && (
          <>
            <p className="results-count" aria-live="polite">
              {filtered.length} de {total} Pokémon
            </p>
            {filtered.length === 0 ? (
              <p className="status">Nenhum Pokémon encontrado.</p>
            ) : (
              <div className="poke-grid">
                {filtered.map((p) => (
                  <PokemonCard
                    key={p.id}
                    pokemon={p}
                    onSelect={(pk) => setSelectedId(pk.id)}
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
        pokemon={selected}
        onClose={() => setSelectedId(null)}
        onPrev={index > 0 ? go(-1) : null}
        onNext={index >= 0 && index < filtered.length - 1 ? go(1) : null}
      />
    </div>
  );
}
