import FavoriteButton from './FavoriteButton';
import TypeBadge from './TypeBadge';
import { pokeName, formatId, typeStyle } from '../utils/types';

export default function PokemonCard({
  pokemon,
  onSelect,
  favorite,
  onToggleFavorite,
}) {
  const { id, name, types, sprite, image } = pokemon;

  return (
    <div className="poke-card-wrap">
      <button
        type="button"
        className="poke-card"
        style={typeStyle(types[0])}
        onClick={() => onSelect(pokemon)}
        aria-label={`Ver detalhes de ${pokeName(name)}`}
      >
        <span className="poke-card__id">{formatId(id)}</span>
        <img
          className="poke-card__img pixelated"
          src={sprite ?? image}
          alt=""
          loading="lazy"
          width="96"
          height="96"
        />
        <span className="poke-card__name">{pokeName(name)}</span>
        <span className="poke-card__types">
          {types.map((t) => (
            <TypeBadge key={t} type={t} />
          ))}
        </span>
      </button>
      <FavoriteButton
        className="poke-card__fav"
        active={favorite}
        onToggle={() => onToggleFavorite(id)}
        name={pokeName(name)}
      />
    </div>
  );
}
