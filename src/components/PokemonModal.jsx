import { useEffect, useRef } from 'react';
import EvolutionChain from './EvolutionChain';
import FavoriteButton from './FavoriteButton';
import TypeBadge from './TypeBadge';
import TypeMatchups from './TypeMatchups';
import { ABILITIES, SPECIES } from '../data/pt-BR';
import { STAT_LABELS, capitalize, formatId, typeStyle } from '../utils/types';

const MAX_STAT = 255;

export default function PokemonModal({
  pokemon,
  byId,
  onSelect,
  onClose,
  onPrev,
  onNext,
  favorite,
  onToggleFavorite,
}) {
  const dialogRef = useRef(null);

  // Abre/fecha o <dialog> nativo (cuida de foco e da tecla Esc)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (pokemon && !dialog.open) dialog.showModal();
    if (!pokemon && dialog.open) dialog.close();
  }, [pokemon]);

  // Ao trocar de Pokémon (setas ou evolução), volta ao topo
  const id = pokemon?.id;
  useEffect(() => {
    if (id != null) dialogRef.current.scrollTop = 0;
  }, [id]);

  useEffect(() => {
    if (!pokemon) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pokemon, onPrev, onNext]);

  const [genus, description] = SPECIES[pokemon?.id] ?? [];
  const total = pokemon?.stats.reduce((sum, s) => sum + s.value, 0);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      onClose={onClose}
      // clique no fundo escuro fecha
      onClick={(e) => e.target === dialogRef.current && onClose()}
      style={pokemon && typeStyle(pokemon.types[0])}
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
            <FavoriteButton
              className="modal__fav"
              active={favorite}
              onToggle={() => onToggleFavorite(pokemon.id)}
              name={capitalize(pokemon.name)}
            />
            <span className="modal__id">{formatId(pokemon.id)}</span>
            <h2 id="modal-title">{capitalize(pokemon.name)}</h2>
            <p className="modal__genus">{genus || ' '}</p>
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
            {description && <p className="modal__desc">{description}</p>}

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
                        (ABILITIES[a.name] ??
                          capitalize(a.name.replaceAll('-', ' '))) +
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

            <h3>Fraquezas e resistências</h3>
            <TypeMatchups types={pokemon.types} />

            <h3>Evolução</h3>
            <EvolutionChain id={pokemon.id} byId={byId} onSelect={onSelect} />
          </div>
        </div>
      )}
    </dialog>
  );
}
