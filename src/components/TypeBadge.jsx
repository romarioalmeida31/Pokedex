import { typeInfo } from '../utils/types';

export default function TypeBadge({ type }) {
  const { color, label } = typeInfo(type);
  return (
    <span className="type-badge" style={{ '--type-color': color }}>
      {label}
    </span>
  );
}
