import { CHAIN_BY_ID } from '../data/evolutions';
import { capitalize } from '../utils/types';

function EvoNode({ node, byId, currentId, onSelect }) {
  const p = byId.get(node.id);
  const current = node.id === currentId;

  return (
    <div className="evo">
      <button
        type="button"
        className={`evo__mon ${current ? 'evo__mon--current' : ''}`}
        onClick={() => onSelect(node.id)}
        disabled={current}
        aria-current={current ? 'true' : undefined}
      >
        <img src={p?.sprite} alt="" width="72" height="72" />
        <span>{p ? capitalize(p.name) : `#${node.id}`}</span>
      </button>

      {node.next.length > 0 && (
        <div className="evo__next">
          {node.next.map((n) => (
            <div key={n.id} className="evo__branch">
              <span className="evo__arrow" aria-label={`evolui com ${n.how}`}>
                <small>{n.how}</small>→
              </span>
              <EvoNode
                node={n}
                byId={byId}
                currentId={currentId}
                onSelect={onSelect}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function EvolutionChain({ id, byId, onSelect }) {
  const root = CHAIN_BY_ID[id];

  if (!root) {
    return <p className="muted">Este Pokémon não evolui.</p>;
  }

  return (
    <div className="evo-chain">
      <EvoNode node={root} byId={byId} currentId={id} onSelect={onSelect} />
    </div>
  );
}
