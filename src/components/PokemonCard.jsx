import TypeBadge from './TypeBadge';
import { capitalize, formatId, typeInfo } from '../utils/types';

export default function PokemonCard({ pokemon, onSelect }) {
  const { id, name, types, image } = pokemon;

  return (
    <button
      type="button"
      className="poke-card"
      style={{ '--type-color': typeInfo(types[0]).color }}
      onClick={() => onSelect(pokemon)}
      aria-label={`Ver detalhes de ${capitalize(name)}`}
    >
      <span className="poke-card__id">{formatId(id)}</span>
      <img
        className="poke-card__img"
        src={image}
        alt=""
        loading="lazy"
        width="160"
        height="160"
      />
      <span className="poke-card__name">{capitalize(name)}</span>
      <span className="poke-card__types">
        {types.map((t) => (
          <TypeBadge key={t} type={t} />
        ))}
      </span>
    </button>
  );
}
