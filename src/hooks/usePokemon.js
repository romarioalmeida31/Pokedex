import { useCallback, useEffect, useState } from 'react';

const API = 'https://pokeapi.co/api/v2';
const TOTAL = 151;
const CACHE_KEY = 'pokedex:gen1:v1';

// Mantém só o que a interface usa (a resposta completa tem centenas de KB)
const slim = (p) => ({
  id: p.id,
  name: p.name,
  height: p.height / 10, // metros
  weight: p.weight / 10, // kg
  types: p.types.map((t) => t.type.name),
  abilities: p.abilities.map((a) => ({
    name: a.ability.name,
    hidden: a.is_hidden,
  })),
  stats: p.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })),
  image:
    p.sprites.other?.['official-artwork']?.front_default ??
    p.sprites.front_default,
  sprite: p.sprites.front_default,
});

const readCache = () => {
  try {
    const data = JSON.parse(localStorage.getItem(CACHE_KEY));
    return Array.isArray(data) && data.length === TOTAL ? data : null;
  } catch {
    return null;
  }
};

const fetchJson = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} em ${url}`);
  return res.json();
};

export function usePokemonList() {
  const [state, setState] = useState(() => {
    const cached = readCache();
    return cached
      ? { status: 'success', data: cached, loaded: TOTAL }
      : { status: 'loading', data: [], loaded: 0 };
  });

  const load = useCallback(async () => {
    setState({ status: 'loading', data: [], loaded: 0 });
    try {
      const ids = Array.from({ length: TOTAL }, (_, i) => i + 1);
      // Todas as requisições em paralelo, contando o progresso
      const data = await Promise.all(
        ids.map(async (id) => {
          const p = slim(await fetchJson(`${API}/pokemon/${id}`));
          setState((s) => ({ ...s, loaded: s.loaded + 1 }));
          return p;
        }),
      );
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
      } catch {
        // cache é opcional
      }
      setState({ status: 'success', data, loaded: TOTAL });
    } catch (error) {
      setState({ status: 'error', data: [], loaded: 0, error });
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!readCache()) load();
  }, [load]);

  return { ...state, total: TOTAL, retry: load };
}
