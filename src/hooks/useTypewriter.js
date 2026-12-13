import { useEffect, useState } from 'react';

const SPEED = 18; // ms por letra

const reducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Revela o texto letra por letra, como uma caixa de diálogo de RPG.
// `skip()` mostra tudo de uma vez.
export function useTypewriter(text) {
  const [state, setState] = useState({ text, count: 0 });

  // Reinicia quando o texto muda (ex.: ao trocar de Pokémon)
  if (state.text !== text) setState({ text, count: 0 });

  const total = text?.length ?? 0;
  const count = reducedMotion() ? total : state.count;

  useEffect(() => {
    if (count >= total) return;
    const t = setTimeout(
      () => setState((s) => ({ ...s, count: s.count + 1 })),
      SPEED,
    );
    return () => clearTimeout(t);
  }, [count, total]);

  return {
    shown: text?.slice(0, count) ?? '',
    done: count >= total,
    skip: () => setState({ text, count: total }),
  };
}
