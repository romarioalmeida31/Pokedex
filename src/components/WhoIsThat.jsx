import { useCallback, useEffect, useRef, useState } from 'react';
import { pokeName, formatId, typeStyle } from '../utils/types';

const OPTIONS = 4;
const RECENT = 30; // não repete os últimos N Pokémon sorteados
const BEST_KEY = 'pokedex:quiz-best';

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const newRound = (pokemon, recent) => {
  const pool = pokemon.filter((p) => !recent.includes(p.id));
  const answer = pickRandom(pool.length ? pool : pokemon);
  const others = shuffle(pokemon.filter((p) => p.id !== answer.id)).slice(
    0,
    OPTIONS - 1,
  );
  return { answer, options: shuffle([answer, ...others]) };
};

const readBest = () => Number(localStorage.getItem(BEST_KEY)) || 0;

export default function WhoIsThat({ pokemon }) {
  const [recent, setRecent] = useState([]);
  const [round, setRound] = useState(() => newRound(pokemon, []));
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 });
  const [best, setBest] = useState(readBest);
  const nextRef = useRef(null);

  const answered = picked !== null;
  const correct = picked === round.answer.id;

  const answer = useCallback(
    (id) => {
      if (answered) return;
      const hit = id === round.answer.id;
      const streak = hit ? score.streak + 1 : 0;
      setPicked(id);
      setScore({
        right: score.right + (hit ? 1 : 0),
        total: score.total + 1,
        streak,
      });
      if (streak > best) {
        setBest(streak);
        localStorage.setItem(BEST_KEY, String(streak));
      }
    },
    [answered, round, score, best],
  );

  const next = useCallback(() => {
    const nextRecent = [round.answer.id, ...recent].slice(0, RECENT);
    setRecent(nextRecent);
    setRound(newRound(pokemon, nextRecent));
    setPicked(null);
  }, [pokemon, recent, round]);

  // Teclas 1–4 respondem
  useEffect(() => {
    const onKey = (e) => {
      const n = Number(e.key);
      if (n >= 1 && n <= OPTIONS) answer(round.options[n - 1].id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answer, round]);

  useEffect(() => {
    if (answered) nextRef.current?.focus();
  }, [answered]);

  const { answer: target, options } = round;

  return (
    <section className="quiz" aria-labelledby="quiz-title">
      <h2 id="quiz-title" className="quiz__title">
        Quem é esse Pokémon?
      </h2>

      <div className="quiz__score" aria-live="polite">
        <span>
          Acertos{' '}
          <strong>
            {score.right}/{score.total}
          </strong>
        </span>
        <span>
          Sequência <strong>{score.streak}</strong>
        </span>
        <span>
          Recorde <strong>{best}</strong>
        </span>
      </div>

      <div
        className={`quiz__stage ${answered ? 'quiz__stage--revealed' : ''}`}
        style={typeStyle(target.types[0])}
      >
        <img
          key={target.id}
          className="quiz__img pixelated"
          src={target.sprite ?? target.image}
          alt={answered ? pokeName(target.name) : 'Pokémon misterioso'}
          width="288"
          height="288"
          draggable="false"
        />
        {answered && (
          <p className="quiz__reveal" role="status">
            {correct ? 'Acertou! ' : 'Errou! '}É o{' '}
            <strong>{pokeName(target.name)}</strong> {formatId(target.id)}
          </p>
        )}
      </div>

      <div className="quiz__options">
        {options.map((p, i) => {
          let state = '';
          if (answered && p.id === target.id) state = 'quiz__option--right';
          else if (answered && p.id === picked) state = 'quiz__option--wrong';
          return (
            <button
              key={p.id}
              type="button"
              className={`quiz__option ${state}`}
              onClick={() => answer(p.id)}
              disabled={answered}
            >
              <kbd>{i + 1}</kbd> {pokeName(p.name)}
            </button>
          );
        })}
      </div>

      <button
        ref={nextRef}
        type="button"
        className="button quiz__next"
        onClick={next}
        disabled={!answered}
      >
        Próximo →
      </button>
      <p className="muted quiz__hint">
        Dica: use as teclas 1 a 4 para responder e Enter para continuar.
      </p>
    </section>
  );
}
