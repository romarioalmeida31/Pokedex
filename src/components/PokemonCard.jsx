import FavoriteButton from './FavoriteButton';
import TypeBadge from './TypeBadge';
import { capitalize, formatId, typeStyle } from '../utils/types';

export default function PokemonCard({
  pokemon,
  onSelect,
  favorite,
  onToggleFavorite,
}) {
  const { id, name, types, image } = pokemon;

  return (
    <div className="poke-card-wrap">
      <button
        type="button"
        className="poke-card"
        style={typeStyle(types[0])}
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
      <FavoriteButton
        className="poke-card__fav"
        active={favorite}
        onToggle={() => onToggleFavorite(id)}
        name={capitalize(name)}
      />
    </div>
  );
}
