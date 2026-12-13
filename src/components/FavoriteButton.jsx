export default function FavoriteButton({ active, onToggle, name, className }) {
  return (
    <button
      type="button"
      className={`fav-button ${active ? 'fav-button--on' : ''} ${className ?? ''}`}
      onClick={onToggle}
      aria-pressed={active}
      aria-label={
        active ? `Remover ${name} dos favoritos` : `Favoritar ${name}`
      }
      title={active ? 'Remover dos favoritos' : 'Favoritar'}
    >
      <svg viewBox="0 0 7 6" aria-hidden="true" shapeRendering="crispEdges">
        <path d="M1 0h2v1H1zM4 0h2v1H4zM0 1h7v2H0zM1 3h5v1H1zM2 4h3v1H2zM3 5h1v1H3z" />
      </svg>
    </button>
  );
}
