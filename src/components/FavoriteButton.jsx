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
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s-7.5-4.6-9.6-9.4C.9 8 3.1 4 7 4c2.2 0 3.6 1.2 5 3 1.4-1.8 2.8-3 5-3 3.9 0 6.1 4 4.6 7.6C19.5 16.4 12 21 12 21z" />
      </svg>
    </button>
  );
}
