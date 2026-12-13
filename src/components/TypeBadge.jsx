import { typeInfo, typeStyle } from '../utils/types';

export default function TypeBadge({ type }) {
  const { label } = typeInfo(type);
  return (
    <span className="type-badge" style={typeStyle(type)}>
      {label}
    </span>
  );
}
