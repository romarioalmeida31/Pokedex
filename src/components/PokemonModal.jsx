import { useEffect, useRef } from 'react';
import TypeBadge from './TypeBadge';
import { useSpecies } from '../hooks/usePokemon';
import { STAT_LABELS, capitalize, formatId, typeInfo } from '../utils/types';

const MAX_STAT = 255;

export default function PokemonModal({ pokemon, onClose, onPrev, onNext }) {
  const dialogRef = useRef(null);
  const species = useSpecies(pokemon?.id);

  // Abre/fecha o <dialog> nativo (cuida de foco e da tecla Esc)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (pokemon && !dialog.open) dialog.showModal();
    if (!pokemon && dialog.open) dialog.close();
  }, [pokemon]);

  useEffect(() => {
    if (!pokemon) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pokemon, onPrev, onNext]);

  const total = pokemon?.stats.reduce((sum, s) => sum + s.value, 0);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      onClose={onClose}
      // clique no fundo escuro fecha
      onClick={(e) => e.target === dialogRef.current && onClose()}
      style={pokemon && { '--type-color': typeInfo(pokemon.types[0]).color }}
      aria-labelledby="modal-title"
    >
      {pokemon && (
        <div className="modal__content">
          <header className="modal__hero">
            <button
              type="button"
              className="modal__close"
              onClick={onClose}
              aria-label="Fechar"
            >
              ×
            </button>
            <span className="modal__id">{formatId(pokemon.id)}</span>
            <h2 id="modal-title">{capitalize(pokemon.name)}</h2>
            <p className="modal__genus">{species.data?.genus || ' '}</p>
            <div className="poke-card__types">
              {pokemon.types.map((t) => (
                <TypeBadge key={t} type={t} />
              ))}
            </div>
            <img
              className="modal__img"
              src={pokemon.image}
              alt={capitalize(pokemon.name)}
              width="220"
              height="220"
            />
            <button
              type="button"
              className="modal__nav modal__nav--prev"
              onClick={onPrev}
              disabled={!onPrev}
              aria-label="Pokémon anterior"
            >
              ‹
            </button>
            <button
              type="button"
              className="modal__nav modal__nav--next"
              onClick={onNext}
              disabled={!onNext}
              aria-label="Próximo Pokémon"
            >
              ›
            </button>
          </header>

          <div className="modal__body">
            <p className="modal__desc">
              {species.error
                ? 'Não foi possível carregar a descrição.'
                : species.data?.description || 'Carregando…'}
            </p>

            <dl className="modal__facts">
              <div>
                <dt>Altura</dt>
                <dd>{pokemon.height.toFixed(1)} m</dd>
              </div>
              <div>
                <dt>Peso</dt>
                <dd>{pokemon.weight.toFixed(1)} kg</dd>
              </div>
              <div>
                <dt>Habilidades</dt>
                <dd>
                  {pokemon.abilities
                    .map(
                      (a) =>
                        capitalize(a.name.replace('-', ' ')) +
                        (a.hidden ? ' (oculta)' : ''),
                    )
                    .join(', ')}
                </dd>
              </div>
            </dl>

            <h3>Atributos base</h3>
            <ul className="stats">
              {pokemon.stats.map((s) => (
                <li key={s.name}>
                  <span className="stats__label">
                    {STAT_LABELS[s.name] ?? s.name}
                  </span>
                  <span className="stats__value">{s.value}</span>
                  <span className="stats__bar">
                    <span style={{ width: `${(s.value / MAX_STAT) * 100}%` }} />
                  </span>
                </li>
              ))}
              <li className="stats__total">
                <span className="stats__label">Total</span>
                <span className="stats__value">{total}</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </dialog>
  );
}
