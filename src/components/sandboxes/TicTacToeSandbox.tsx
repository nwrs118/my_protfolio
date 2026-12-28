import React, { useEffect, useState } from 'react';
import { Lightbulb, RotateCcw } from 'lucide-react';
import { Language, tr } from '../../data/portfolioData';

type Mark = '' | 'X' | 'O';
type Mode = 'pvp' | 'ai';

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const POS_NAMES_FR = [
  'Haut Gauche', 'Haut Centre', 'Haut Droite',
  'Milieu Gauche', 'Centre', 'Milieu Droite',
  'Bas Gauche', 'Bas Centre', 'Bas Droite',
];
const POS_NAMES_EN = [
  'Top Left', 'Top Center', 'Top Right',
  'Middle Left', 'Center', 'Middle Right',
  'Bottom Left', 'Bottom Center', 'Bottom Right',
];
const POS_NAMES_AR = [
  'أعلى اليمين', 'أعلى الوسط', 'أعلى اليسار',
  'وسط اليمين', 'المركز', 'وسط اليسار',
  'أسفل اليمين', 'أسفل الوسط', 'أسفل اليسار',
];

function checkWinner(board: Mark[]): { winner: 'X' | 'O' | 'draw' | null; line: number[] } {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as 'X' | 'O', line };
    }
  }
  if (!board.includes('')) return { winner: 'draw', line: [] };
  return { winner: null, line: [] };
}

function findStrategicMove(board: Mark[], player: 'X' | 'O'): number {
  for (const [a, b, c] of WIN_LINES) {
    const trio = [board[a], board[b], board[c]];
    if (trio.filter((x) => x === player).length === 2 && trio.includes('')) {
      if (board[a] === '') return a;
      if (board[b] === '') return b;
      return c;
    }
  }
  return -1;
}

export const TicTacToeSandbox: React.FC<{ lang: Language }> = ({ lang }) => {
  const [mode, setMode] = useState<Mode>('ai');
  const [board, setBoard] = useState<Mark[]>(Array(9).fill(''));
  const [turn, setTurn] = useState<'X' | 'O'>('X');
  const [scores, setScores] = useState({ X: 0, O: 0, draw: 0 });
  const [history, setHistory] = useState<{ player: 'X' | 'O'; index: number }[]>([]);
  const [hintCell, setHintCell] = useState<number | null>(null);

  const { winner, line } = checkWinner(board);

  const playMove = (index: number, player: 'X' | 'O') => {
    if (board[index] !== '' || winner) return;
    const next = [...board];
    next[index] = player;
    setBoard(next);
    setHistory((h) => [{ player, index }, ...h]);
    setHintCell(null);

    const outcome = checkWinner(next);
    if (outcome.winner === 'X') setScores((s) => ({ ...s, X: s.X + 1 }));
    else if (outcome.winner === 'O') setScores((s) => ({ ...s, O: s.O + 1 }));
    else if (outcome.winner === 'draw') setScores((s) => ({ ...s, draw: s.draw + 1 }));
    else setTurn(player === 'X' ? 'O' : 'X');
  };

  useEffect(() => {
    if (mode !== 'ai' || turn !== 'O' || winner) return;
    const timer = setTimeout(() => {
      let move = findStrategicMove(board, 'O');
      if (move === -1) move = findStrategicMove(board, 'X');
      if (move === -1 && board[4] === '') move = 4;
      if (move === -1) {
        const corners = [0, 2, 6, 8].filter((i) => board[i] === '');
        if (corners.length) move = corners[Math.floor(Math.random() * corners.length)];
      }
      if (move === -1) {
        const empty = board.map((v, i) => (v === '' ? i : -1)).filter((i) => i !== -1);
        if (empty.length) move = empty[Math.floor(Math.random() * empty.length)];
      }
      if (move !== -1) playMove(move, 'O');
    }, 340);
    return () => clearTimeout(timer);
  });

  const resetRound = (nextMode: Mode = mode) => {
    setMode(nextMode);
    setBoard(Array(9).fill(''));
    setTurn('X');
    setHistory([]);
    setHintCell(null);
  };

  const suggestHint = () => {
    if (winner) return;
    let move = findStrategicMove(board, turn);
    if (move === -1) move = findStrategicMove(board, turn === 'X' ? 'O' : 'X');
    if (move === -1 && board[4] === '') move = 4;
    if (move === -1) {
      const open = board.findIndex((c) => c === '');
      move = open;
    }
    if (move !== -1) setHintCell(move);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
          <button
            type="button"
            onClick={() => resetRound('ai')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              mode === 'ai'
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            {tr(lang, 'Joueur vs IA', 'Player vs AI', 'ضد الذكاء الاصطناعي')}
          </button>
          <button
            type="button"
            onClick={() => resetRound('pvp')}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              mode === 'pvp'
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            {tr(lang, '2 Joueurs', '2 Players', 'لاعبان')}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={suggestHint}
            disabled={!!winner}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Lightbulb className="h-4 w-4 text-orange-500" />
            {tr(lang, 'Indice', 'Hint', 'تلميح')}
          </button>
          <button
            type="button"
            onClick={() => resetRound(mode)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-400 px-3 py-1.5 text-sm font-semibold text-zinc-950 hover:bg-orange-300"
          >
            <RotateCcw className="h-4 w-4" />
            {tr(lang, 'Nouvelle manche', 'New Round', 'جولة جديدة')}
          </button>
        </div>
      </div>

      <div className="font-mono-tabular grid grid-cols-3 gap-4 border-y border-zinc-200 py-3 text-center text-sm dark:border-zinc-800">
        <div>
          <span className="block text-xs text-zinc-500">X ({tr(lang, 'Vous', 'Player 1', 'اللاعب 1')})</span>
          <strong className="text-lg text-zinc-900 dark:text-zinc-100">{scores.X}</strong>
        </div>
        <div>
          <span className="block text-xs text-zinc-500">{tr(lang, 'Nuls', 'Draws', 'تعادل')}</span>
          <strong className="text-lg text-zinc-900 dark:text-zinc-100">{scores.draw}</strong>
        </div>
        <div>
          <span className="block text-xs text-zinc-500">
            O ({mode === 'ai' ? tr(lang, 'IA', 'AI', 'ذكاء اصطناعي') : tr(lang, 'Joueur 2', 'Player 2', 'اللاعب 2')})
          </span>
          <strong className="text-lg text-zinc-900 dark:text-zinc-100">{scores.O}</strong>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_240px]">
        <div className="flex flex-col items-center gap-4">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {winner === 'draw'
              ? tr(lang, 'Match nul !', 'Draw!', 'تعادل!')
              : winner
                ? tr(
                    lang,
                    `Victoire du joueur ${winner} !`,
                    `Player ${winner} wins!`,
                    `فاز اللاعب ${winner}!`
                  )
                : tr(lang, `Tour de ${turn}`, `${turn}'s turn`, `دور ${turn}`)}
          </p>
          <div className="grid w-full max-w-[300px] grid-cols-3 gap-2.5">
            {board.map((mark, idx) => {
              const isWinCell = line.includes(idx);
              const isHint = hintCell === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (mode === 'ai' && turn === 'O') return;
                    playMove(idx, turn);
                  }}
                  className={`flex aspect-square items-center justify-center rounded-xl border font-display text-3xl font-bold transition-all ${
                    isWinCell
                      ? 'border-orange-500 bg-orange-400/20 text-orange-600 dark:text-orange-400'
                      : isHint
                        ? 'border-orange-500 ring-2 ring-orange-400/50 bg-white dark:bg-zinc-900'
                        : 'border-zinc-200 bg-zinc-50 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600'
                  }`}
                >
                  <span className={mark === 'X' ? 'text-zinc-900 dark:text-white' : 'text-orange-600 dark:text-orange-400'}>
                    {mark}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-zinc-200 pt-4 md:border-s md:border-t-0 md:ps-6 md:pt-0 dark:border-zinc-800">
          <h4 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {tr(lang, 'Historique des coups', 'Move History', 'سجل الحركات')}
          </h4>
          {history.length === 0 ? (
            <p className="text-xs text-zinc-500">
              {tr(lang, 'Aucun coup joué.', 'No moves played yet.', 'لم تُلعب أي حركة بعد.')}
            </p>
          ) : (
            <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
              {history.map((item, i) => (
                <li key={i} className="flex justify-between py-1 border-b border-zinc-100 dark:border-zinc-800/70">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">{item.player}</span>
                  <span>
                    {tr(lang, POS_NAMES_FR[item.index], POS_NAMES_EN[item.index], POS_NAMES_AR[item.index])}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
