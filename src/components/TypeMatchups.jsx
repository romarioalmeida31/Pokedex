import TypeBadge from './TypeBadge';
import { defensiveMatchups } from '../utils/typeChart';

const GROUPS = [
  { key: 4, label: 'Muito fraco', mult: '4×' },
  { key: 2, label: 'Fraco', mult: '2×' },
  { key: 0.5, label: 'Resiste', mult: '½×' },
  { key: 0.25, label: 'Resiste muito', mult: '¼×' },
  { key: 0, label: 'Imune', mult: '0×' },
];

export default function TypeMatchups({ types }) {
  const groups = defensiveMatchups(types);

  return (
    <dl className="matchups">
      {GROUPS.filter((g) => groups[g.key].length > 0).map((g) => (
        <div
          key={g.key}
          className={`matchups__row matchups__row--${g.key > 1 ? 'weak' : 'strong'}`}
        >
          <dt>
            {g.label} <span className="matchups__mult">{g.mult}</span>
          </dt>
          <dd>
            {groups[g.key].map((t) => (
              <TypeBadge key={t} type={t} />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
