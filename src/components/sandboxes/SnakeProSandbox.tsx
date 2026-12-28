import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play, RotateCcw } from 'lucide-react';
import { Language, tr } from '../../data/portfolioData';

type Point = { x: number; y: number };
type FoodType = 'normal' | 'golden' | 'speed' | 'reverse';
interface Food extends Point {
  type: FoodType;
}

const GRID_SIZE = 20;
const CANVAS_PX = 360;
const TILE_COUNT = CANVAS_PX / GRID_SIZE;

const FOOD_META: Record<FoodType, { color: string; score: number }> = {
  normal: { color: '#EF4444', score: 10 },
  golden: { color: '#F97316', score: 30 },
  speed: { color: '#A855F7', score: 20 },
  reverse: { color: '#9A3412', score: -10 },
};

export const SnakeProSandbox: React.FC<{ lang: Language }> = ({ lang }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    return Number(localStorage.getItem('neurva_snake_high') || '0');
  });
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [activeEffect, setActiveEffect] = useState<string | null>(null);

  const stateRef = useRef({
    snake: [{ x: 9, y: 9 }],
    dx: 1,
    dy: 0,
    foods: [] as Food[],
    obstacles: [] as Point[],
    score: 0,
    effect: null as FoodType | null,
    effectEndsAt: 0,
  });

  const spawnFood = useCallback((count = 1) => {
    const s = stateRef.current;
    const types: FoodType[] = ['normal', 'normal', 'golden', 'speed', 'reverse'];
    for (let i = 0; i < count; i++) {
      let x = Math.floor(Math.random() * TILE_COUNT);
      let y = Math.floor(Math.random() * TILE_COUNT);
      let tries = 0;
      while (
        tries < 30 &&
        (s.snake.some((seg) => seg.x === x && seg.y === y) ||
          s.obstacles.some((o) => o.x === x && o.y === y))
      ) {
        x = Math.floor(Math.random() * TILE_COUNT);
        y = Math.floor(Math.random() * TILE_COUNT);
        tries++;
      }
      s.foods.push({ x, y, type: types[Math.floor(Math.random() * types.length)] });
    }
  }, []);

  const initBoard = useCallback(() => {
    const s = stateRef.current;
    s.snake = [{ x: 9, y: 9 }, { x: 8, y: 9 }];
    s.dx = 1;
    s.dy = 0;
    s.foods = [];
    s.obstacles = [];
    s.score = 0;
    s.effect = null;
    s.effectEndsAt = 0;
    for (let i = 0; i < 4; i++) {
      const ox = Math.floor(Math.random() * TILE_COUNT);
      const oy = Math.floor(Math.random() * TILE_COUNT);
      if (Math.abs(ox - 9) > 2 || Math.abs(oy - 9) > 2) {
        s.obstacles.push({ x: ox, y: oy });
      }
    }
    spawnFood(4);
    setScore(0);
    setGameOver(false);
    setActiveEffect(null);
  }, [spawnFood]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const s = stateRef.current;

    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, CANVAS_PX, CANVAS_PX);

    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let p = 0; p <= CANVAS_PX; p += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, CANVAS_PX);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(CANVAS_PX, p);
      ctx.stroke();
    }

    // Obstacles
    ctx.fillStyle = '#52525B';
    s.obstacles.forEach((o) => {
      ctx.fillRect(o.x * GRID_SIZE + 2, o.y * GRID_SIZE + 2, GRID_SIZE - 4, GRID_SIZE - 4);
    });

    // Foods
    s.foods.forEach((f) => {
      ctx.fillStyle = FOOD_META[f.type].color;
      ctx.beginPath();
      ctx.arc(
        f.x * GRID_SIZE + GRID_SIZE / 2,
        f.y * GRID_SIZE + GRID_SIZE / 2,
        GRID_SIZE / 2 - 3,
        0,
        Math.PI * 2
      );
      ctx.fill();
    });

    // Snake
    s.snake.forEach((seg, idx) => {
      ctx.fillStyle = idx === 0 ? '#F97316' : `rgba(249, 115, 22, ${Math.max(0.35, 0.9 - idx * 0.05)})`;
      ctx.beginPath();
      ctx.roundRect(seg.x * GRID_SIZE + 1.5, seg.y * GRID_SIZE + 1.5, GRID_SIZE - 3, GRID_SIZE - 3, 4);
      ctx.fill();
    });
  }, []);

  useEffect(() => {
    initBoard();
    draw();
  }, [initBoard, draw]);

  const setDirection = useCallback((ndx: number, ndy: number) => {
    const s = stateRef.current;
    if (s.dx === -ndx && s.dy === -ndy) return;
    s.dx = ndx;
    s.dy = ndy;
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!running) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'ArrowLeft') setDirection(-1, 0);
      if (e.key === 'ArrowRight') setDirection(1, 0);
      if (e.key === 'ArrowUp') setDirection(0, -1);
      if (e.key === 'ArrowDown') setDirection(0, 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running, setDirection]);

  useEffect(() => {
    if (!running || gameOver) return;
    const speedMs = stateRef.current.effect === 'speed' ? 85 : 135;

    const id = setInterval(() => {
      const s = stateRef.current;
      if (s.effect && Date.now() > s.effectEndsAt) {
        s.effect = null;
        setActiveEffect(null);
      }
      const mult = s.effect === 'reverse' ? -1 : 1;
      const head = {
        x: s.snake[0].x + s.dx * mult,
        y: s.snake[0].y + s.dy * mult,
      };

      const hitWall = head.x < 0 || head.x >= TILE_COUNT || head.y < 0 || head.y >= TILE_COUNT;
      const hitSelf = s.snake.some((seg) => seg.x === head.x && seg.y === head.y);
      const hitObs = s.obstacles.some((o) => o.x === head.x && o.y === head.y);

      if (hitWall || hitSelf || hitObs) {
        setRunning(false);
        setGameOver(true);
        if (s.score > highScore) {
          setHighScore(s.score);
          localStorage.setItem('neurva_snake_high', String(s.score));
        }
        draw();
        return;
      }

      s.snake.unshift(head);
      const foodIdx = s.foods.findIndex((f) => f.x === head.x && f.y === head.y);
      if (foodIdx !== -1) {
        const eaten = s.foods[foodIdx];
        const bonus = s.effect === 'golden' ? 2 : 1;
        s.score = Math.max(0, s.score + FOOD_META[eaten.type].score * bonus);
        setScore(s.score);
        if (eaten.type !== 'normal') {
          s.effect = eaten.type;
          s.effectEndsAt = Date.now() + 7000;
          setActiveEffect(eaten.type);
        }
        s.foods.splice(foodIdx, 1);
        spawnFood(1);
      } else {
        s.snake.pop();
      }
      draw();
    }, speedMs);

    return () => clearInterval(id);
  }, [running, gameOver, draw, highScore, spawnFood]);

  const startOrRestart = () => {
    initBoard();
    draw();
    setRunning(true);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="font-mono-tabular flex items-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
          <span>
            Score: <strong className="text-zinc-900 dark:text-zinc-100">{score}</strong>
          </span>
          <span>
            {tr(lang, 'Record', 'High Score', 'الأفضل')}:{' '}
            <strong className="text-zinc-900 dark:text-zinc-100">{highScore}</strong>
          </span>
          {activeEffect && (
            <span className="font-sans font-semibold text-orange-600 dark:text-orange-400">
              {activeEffect === 'golden'
                ? 'Score ×2'
                : activeEffect === 'speed'
                  ? tr(lang, 'Vitesse +', 'Speed +', 'سرعة +')
                  : tr(lang, 'Contrôles inversés', 'Reversed', 'تحكم معكوس')}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => (gameOver ? startOrRestart() : setRunning((r) => !r))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-400 px-3.5 py-1.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-orange-300"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running
              ? tr(lang, 'Pause', 'Pause', 'إيقاف مؤقت')
              : gameOver
                ? tr(lang, 'Rejouer', 'Play Again', 'إعادة اللعب')
                : tr(lang, 'Démarrer', 'Start', 'ابدأ')}
          </button>
          <button
            type="button"
            onClick={startOrRestart}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="h-4 w-4" />
            {tr(lang, 'Réinitialiser', 'Reset', 'إعادة ضبط')}
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:justify-center">
        <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
          <canvas ref={canvasRef} width={CANVAS_PX} height={CANVAS_PX} className="block max-w-full" />
          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-zinc-950/85 p-4 text-center">
              <p className="font-display text-2xl font-bold text-white">Game Over</p>
              <p className="font-mono-tabular text-sm text-zinc-300">
                Score : {score}
              </p>
              <button
                type="button"
                onClick={startOrRestart}
                className="rounded-lg bg-orange-400 px-4 py-2 text-sm font-semibold text-zinc-950"
              >
                {tr(lang, 'Nouvelle partie', 'Play Again', 'لعبة جديدة')}
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="grid grid-cols-3 gap-2">
            <div />
            <button
              type="button"
              onClick={() => setDirection(0, -1)}
              aria-label="Up"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
            <div />
            <button
              type="button"
              onClick={() => setDirection(-1, 0)}
              aria-label="Left"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setDirection(0, 1)}
              aria-label="Down"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
            >
              <ArrowDown className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setDirection(1, 0)}
              aria-label="Right"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <p>{tr(lang, 'Flèches clavier ou pavé tactile', 'Arrow keys or D-pad', 'أسهم لوحة المفاتيح أو أزرار اللمس')}</p>
            <p>
              {tr(
                lang,
                'Rouge +10 · Or ×2 · Violet Vitesse · Gris Obstacles',
                'Red +10 · Gold ×2 · Purple Speed · Gray Obstacles',
                'أحمر +10 · ذهبي ×2 · بنفسجي سرعة · رمادي عوائق'
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
