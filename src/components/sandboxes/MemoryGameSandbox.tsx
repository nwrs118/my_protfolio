import React, { useEffect, useState } from 'react';
import { Lightbulb, RotateCcw, Star } from 'lucide-react';
import { Language, tr } from '../../data/portfolioData';

interface Card {
  id: number;
  symbol: string;
  flipped: boolean;
  matched: boolean;
}

const SYMBOLS_EASY = ['🐶', '🐱', '🐻', '🐼', '🐰', '🦁', '🐯', '🐸'];
const SYMBOLS_HARD = [
  '🐶', '🐱', '🐻', '🐼', '🐰', '🦁', '🐯', '🐸', '🦊',
  '🐮', '🐷', '🐵', '🐔', '🐧', '🦄', '🐙', '🐠', '🦋',
];

function createDeck(difficulty: 'easy' | 'hard'): Card[] {
  const base = difficulty === 'easy' ? SYMBOLS_EASY : SYMBOLS_HARD;
  const pairs = [...base, ...base];
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs.map((symbol, idx) => ({
    id: idx,
    symbol,
    flipped: false,
    matched: false,
  }));
}

export const MemoryGameSandbox: React.FC<{ lang: Language }> = ({ lang }) => {
  const [difficulty, setDifficulty] = useState<'easy' | 'hard'>('easy');
  const [cards, setCards] = useState<Card[]>(() => createDeck('easy'));
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [locked, setLocked] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(() => {
    const saved = localStorage.getItem('neurva_memory_best_easy');
    return saved ? Number(saved) : null;
  });

  const totalPairs = difficulty === 'easy' ? 8 : 18;
  const matchedPairs = cards.filter((c) => c.matched).length / 2;
  const isComplete = matchedPairs === totalPairs;

  useEffect(() => {
    if (isComplete) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [isComplete, difficulty, moves]);

  const resetGame = (mode: 'easy' | 'hard' = difficulty) => {
    setDifficulty(mode);
    setCards(createDeck(mode));
    setSelectedIds([]);
    setMoves(0);
    setSeconds(0);
    setLocked(false);
    const saved = localStorage.getItem(`neurva_memory_best_${mode}`);
    setBestScore(saved ? Number(saved) : null);
  };

  useEffect(() => {
    if (isComplete && moves > 0) {
      const key = `neurva_memory_best_${difficulty}`;
      const existing = localStorage.getItem(key);
      if (!existing || moves < Number(existing)) {
        localStorage.setItem(key, String(moves));
        setBestScore(moves);
      }
    }
  }, [isComplete, moves, difficulty]);

  const handleCardClick = (id: number) => {
    if (locked || isComplete) return;
    const target = cards.find((c) => c.id === id);
    if (!target || target.flipped || target.matched) return;

    const updated = cards.map((c) => (c.id === id ? { ...c, flipped: true } : c));
    setCards(updated);

    const nextSelected = [...selectedIds, id];
    setSelectedIds(nextSelected);

    if (nextSelected.length === 2) {
      setLocked(true);
      setMoves((m) => m + 1);
      const [firstId, secondId] = nextSelected;
      const first = updated.find((c) => c.id === firstId)!;
      const second = updated.find((c) => c.id === secondId)!;

      if (first.symbol === second.symbol) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, matched: true } : c
            )
          );
          setSelectedIds([]);
          setLocked(false);
        }, 240);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, flipped: false } : c
            )
          );
          setSelectedIds([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  const handleHint = () => {
    if (locked || selectedIds.length > 0 || isComplete) return;
    const unmatched = cards.filter((c) => !c.matched && !c.flipped);
    const map = new Map<string, number>();
    let pair: [number, number] | null = null;
    for (const c of unmatched) {
      if (map.has(c.symbol)) {
        pair = [map.get(c.symbol)!, c.id];
        break;
      }
      map.set(c.symbol, c.id);
    }
    if (!pair) return;
    setLocked(true);
    setCards((prev) =>
      prev.map((c) => (c.id === pair![0] || c.id === pair![1] ? { ...c, flipped: true } : c))
    );
    setTimeout(() => {
      setCards((prev) =>
        prev.map((c) => (c.id === pair![0] || c.id === pair![1] ? { ...c, flipped: false } : c))
      );
      setLocked(false);
    }, 850);
  };

  const stars = moves <= totalPairs * 1.4 ? 3 : moves <= totalPairs * 2 ? 2 : 1;
  const formattedTime = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
          <button
            type="button"
            onClick={() => resetGame('easy')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              difficulty === 'easy'
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            {tr(lang, 'Facile (4×4)', 'Easy (4×4)', 'سهل (4×4)')}
          </button>
          <button
            type="button"
            onClick={() => resetGame('hard')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              difficulty === 'hard'
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            {tr(lang, 'Difficile (6×6)', 'Hard (6×6)', 'صعب (6×6)')}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleHint}
            disabled={locked || isComplete}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Lightbulb className="h-4 w-4 text-orange-500" />
            {tr(lang, 'Indice', 'Hint', 'تلميح')}
          </button>
          <button
            type="button"
            onClick={() => resetGame(difficulty)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-400 px-3 py-1.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-orange-300"
          >
            <RotateCcw className="h-4 w-4" />
            {tr(lang, 'Rejouer', 'Restart', 'إعادة')}
          </button>
        </div>
      </div>

      <div className="font-mono-tabular flex flex-wrap items-center justify-between gap-4 border-y border-zinc-200 py-3 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        <span>
          {tr(lang, 'Coups', 'Moves', 'المحاولات')}: <strong className="text-zinc-900 dark:text-zinc-100">{moves}</strong>
        </span>
        <span>
          {tr(lang, 'Temps', 'Time', 'الوقت')}: <strong className="text-zinc-900 dark:text-zinc-100">{formattedTime}</strong>
        </span>
        <span>
          {tr(lang, 'Paires', 'Pairs', 'الأزواج')}:{' '}
          <strong className="text-zinc-900 dark:text-zinc-100">
            {matchedPairs}/{totalPairs}
          </strong>
        </span>
        <span>
          {tr(lang, 'Record', 'Best', 'الأفضل')}:{' '}
          <strong className="text-zinc-900 dark:text-zinc-100">{bestScore ?? '—'}</strong>
        </span>
      </div>

      {isComplete && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-orange-500/40 bg-orange-400/10 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex gap-1 text-orange-500">
              {[1, 2, 3].map((n) => (
                <Star key={n} className={`h-5 w-5 ${n <= stars ? 'fill-orange-400 text-orange-500' : 'text-zinc-400'}`} />
              ))}
            </div>
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {tr(
                lang,
                `Bravo ! Terminé en ${moves} coups (${formattedTime}).`,
                `Completed in ${moves} moves (${formattedTime}).`,
                `أحسنت! أنهيت اللعبة في ${moves} محاولة (${formattedTime}).`
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => resetGame(difficulty)}
            className="rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            {tr(lang, 'Nouvelle partie', 'Play Again', 'لعبة جديدة')}
          </button>
        </div>
      )}

      <div
        className={`mx-auto grid gap-2.5 ${
          difficulty === 'easy' ? 'max-w-md grid-cols-4' : 'max-w-xl grid-cols-6'
        }`}
      >
        {cards.map((card) => {
          const isOpen = card.flipped || card.matched;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardClick(card.id)}
              aria-label={isOpen ? card.symbol : 'Hidden card'}
              className={`flex aspect-square items-center justify-center rounded-xl border text-2xl transition-all duration-150 focus-visible:outline-2 focus-visible:outline-orange-500 sm:text-3xl ${
                card.matched
                  ? 'border-emerald-500/50 bg-emerald-500/15'
                  : isOpen
                    ? 'border-orange-500 bg-white dark:bg-zinc-800'
                    : 'border-zinc-200 bg-zinc-100 text-zinc-400 hover:-translate-y-0.5 hover:border-orange-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-orange-500/60'
              }`}
            >
              {isOpen ? card.symbol : '?'}
            </button>
          );
        })}
      </div>
    </div>
  );
};
