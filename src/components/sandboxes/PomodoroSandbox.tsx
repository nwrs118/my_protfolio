import React, { useEffect, useMemo, useState } from 'react';
import { Check, Pause, Play, Plus, RotateCcw, SkipForward, Trash2 } from 'lucide-react';
import { Language, tr } from '../../data/portfolioData';

type Phase = 'focus' | 'short' | 'long';

interface TaskItem {
  id: string;
  text: string;
  done: boolean;
}

const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;

function getTodayKey(): (typeof DAY_KEYS)[number] {
  const jsDay = new Date().getDay(); // 0=Sun..6=Sat
  const map: Record<number, (typeof DAY_KEYS)[number]> = {
    1: 'mon',
    2: 'tue',
    3: 'wed',
    4: 'thu',
    5: 'fri',
    6: 'sat',
    0: 'sun',
  };
  return map[jsDay];
}

function playBellChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.46);
    });
  } catch {
    // Audio playback blocked or unavailable
  }
}

export const PomodoroSandbox: React.FC<{ lang: Language }> = ({ lang }) => {
  const [durations, setDurations] = useState({ focus: 25, short: 5, long: 15 });
  const [phase, setPhase] = useState<Phase>('focus');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [completedCycles, setCompletedCycles] = useState(0);
  const [phaseBanner, setPhaseBanner] = useState<string | null>(null);

  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    try {
      const raw = localStorage.getItem('neurva_pomo_tasks');
      if (raw) return JSON.parse(raw) as TaskItem[];
    } catch {
      // ignore
    }
    return [
      { id: '1', text: tr(lang, 'Finaliser le prototype React', 'Finalize React prototype', 'إنهاء نموذج React'), done: false },
      { id: '2', text: tr(lang, 'Réviser les algorithmes Python', 'Review Python algorithms', 'مراجعة خوارزميات Python'), done: true },
    ];
  });
  const [newTask, setNewTask] = useState('');

  const [weeklyStats, setWeeklyStats] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem('neurva_pomo_weekly');
      if (raw) return JSON.parse(raw) as Record<string, number>;
    } catch {
      // ignore
    }
    return { mon: 2, tue: 3, wed: 1, thu: 4, fri: 2, sat: 1, sun: 0 };
  });

  useEffect(() => {
    try {
      localStorage.setItem('neurva_pomo_tasks', JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem('neurva_pomo_weekly', JSON.stringify(weeklyStats));
    } catch {
      // ignore
    }
  }, [weeklyStats]);

  const totalPhaseSeconds = durations[phase] * 60;
  const progress = totalPhaseSeconds > 0 ? (totalPhaseSeconds - secondsLeft) / totalPhaseSeconds : 0;

  const switchPhase = (next: Phase, autoRun = false) => {
    setPhase(next);
    setSecondsLeft(durations[next] * 60);
    setRunning(autoRun);
  };

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          playBellChime();
          setRunning(false);
          if (phase === 'focus') {
            const nextCount = completedCycles + 1;
            setCompletedCycles(nextCount);
            const today = getTodayKey();
            setWeeklyStats((w) => ({ ...w, [today]: (w[today] || 0) + 1 }));
            const nextPhase: Phase = nextCount % 4 === 0 ? 'long' : 'short';
            setPhaseBanner(
              tr(
                lang,
                'Session de concentration terminée. Passez en pause !',
                'Focus session complete. Time for a break!',
                'انتهت جلسة التركيز. حان وقت الاستراحة!'
              )
            );
            setPhase(nextPhase);
            return durations[nextPhase] * 60;
          } else {
            setPhaseBanner(
              tr(
                lang,
                'Pause terminée. Prêt pour un nouveau cycle !',
                'Break complete. Ready for the next focus block!',
                'انتهت الاستراحة. جاهز لجلسة تركيز جديدة!'
              )
            );
            setPhase('focus');
            return durations.focus * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, phase, durations, completedCycles, lang]);

  const adjustDuration = (key: Phase, delta: number) => {
    setDurations((prev) => {
      const nextVal = Math.min(90, Math.max(1, prev[key] + delta));
      const updated = { ...prev, [key]: nextVal };
      if (phase === key && !running) {
        setSecondsLeft(nextVal * 60);
      }
      return updated;
    });
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;
    setTasks((prev) => [...prev, { id: String(Date.now()), text: trimmed, done: false }]);
    setNewTask('');
  };

  const formattedClock = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;
  const maxWeekly = useMemo(() => Math.max(4, ...Object.values(weeklyStats)), [weeklyStats]);
  const dayLabels = tr(
    lang,
    ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    ['إث', 'ثل', 'أر', 'خم', 'جم', 'سب', 'أح']
  );
  const circumference = 2 * Math.PI * 82;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Circular Timer & Settings */}
      <div className="space-y-6 lg:col-span-6">
        <div className="flex flex-wrap gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
          {([
            ['focus', tr(lang, 'Travail', 'Focus', 'تركيز')],
            ['short', tr(lang, 'Pause courte', 'Short Break', 'استراحة قصيرة')],
            ['long', tr(lang, 'Pause longue', 'Long Break', 'استراحة طويلة')],
          ] as [Phase, string][]).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setPhaseBanner(null);
                switchPhase(key, false);
              }}
              className={`flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                phase === key
                  ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {phaseBanner && (
          <div className="flex items-center justify-between gap-3 rounded-lg border border-orange-500/40 bg-orange-400/10 px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100">
            <span>{phaseBanner}</span>
            <button
              type="button"
              onClick={() => setPhaseBanner(null)}
              className="text-xs font-semibold text-orange-600 dark:text-orange-400"
            >
              OK
            </button>
          </div>
        )}

        <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 py-8 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="relative flex h-52 w-52 items-center justify-center">
            <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
              <circle
                cx="100"
                cy="100"
                r="82"
                stroke="currentColor"
                className="text-zinc-200 dark:text-zinc-800"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="100"
                cy="100"
                r="82"
                stroke="#EA580C"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - progress)}
                className="transition-[stroke-dashoffset] duration-500"
              />
            </svg>
            <div className="absolute text-center">
              <div className="font-mono-tabular text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                {formattedClock}
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {phase === 'focus'
                  ? tr(lang, 'Concentration', 'Deep Focus', 'تركيز عميق')
                  : phase === 'short'
                    ? tr(lang, 'Pause courte', 'Short Break', 'استراحة قصيرة')
                    : tr(lang, 'Pause longue', 'Long Break', 'استراحة طويلة')}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setPhaseBanner(null);
                setRunning((r) => !r);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-orange-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-orange-300"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? tr(lang, 'Pause', 'Pause', 'إيقاف') : tr(lang, 'Démarrer', 'Start', 'ابدأ')}
            </button>
            <button
              type="button"
              onClick={() => switchPhase(phase, false)}
              aria-label={tr(lang, 'Réinitialiser', 'Reset', 'إعادة ضبط')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => switchPhase(phase === 'focus' ? 'short' : 'focus', false)}
              aria-label={tr(lang, 'Phase suivante', 'Skip phase', 'المرحلة التالية')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Duration adjustments */}
        <div className="grid grid-cols-3 gap-3">
          {([
            ['focus', tr(lang, 'Travail (min)', 'Focus (min)', 'تركيز (د)')],
            ['short', tr(lang, 'Courte (min)', 'Short (min)', 'قصيرة (د)')],
            ['long', tr(lang, 'Longue (min)', 'Long (min)', 'طويلة (د)')],
          ] as [Phase, string][]).map(([key, label]) => (
            <div key={key} className="rounded-xl border border-zinc-200 p-3 text-center dark:border-zinc-800">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">{label}</div>
              <div className="mt-2 flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => adjustDuration(key, -1)}
                  className="h-7 w-7 rounded border border-zinc-200 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  -
                </button>
                <span className="font-mono-tabular w-7 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {durations[key]}
                </span>
                <button
                  type="button"
                  onClick={() => adjustDuration(key, 1)}
                  className="h-7 w-7 rounded border border-zinc-200 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Tasks & Weekly Activity */}
      <div className="flex flex-col justify-between gap-6 lg:col-span-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
              {tr(lang, 'Tâches de la session', 'Session Tasks', 'مهام الجلسة')}
            </h4>
            <span className="font-mono-tabular text-xs text-zinc-500">
              {tasks.filter((t) => t.done).length}/{tasks.length}
            </span>
          </div>

          <form onSubmit={addTask} className="flex gap-2">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder={tr(lang, 'Ajouter un objectif...', 'Add a focus objective...', 'أضف مهمة للتركيز...')}
              className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-orange-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <Plus className="h-4 w-4" />
              {tr(lang, 'Ajouter', 'Add', 'إضافة')}
            </button>
          </form>

          <ul className="max-h-56 space-y-2 overflow-y-auto pr-1">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-white px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/70"
              >
                <button
                  type="button"
                  onClick={() =>
                    setTasks((prev) =>
                      prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t))
                    )
                  }
                  className="flex flex-1 items-center gap-3 text-start"
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                      task.done
                        ? 'border-orange-500 bg-orange-400 text-zinc-950'
                        : 'border-zinc-300 dark:border-zinc-700'
                    }`}
                  >
                    {task.done && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span
                    className={`text-sm ${
                      task.done
                        ? 'text-zinc-400 line-through dark:text-zinc-500'
                        : 'text-zinc-800 dark:text-zinc-200'
                    }`}
                  >
                    {task.text}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}
                  aria-label={tr(lang, 'Supprimer la tâche', 'Delete task', 'حذف المهمة')}
                  className="text-zinc-400 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Weekly Focus Bar Chart */}
        <div className="rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {tr(lang, 'Activité hebdomadaire (cycles)', 'Weekly Focus (cycles)', 'النشاط الأسبوعي (الدورات)')}
            </span>
            <span className="font-mono-tabular text-xs text-zinc-500">
              {tr(
                lang,
                `Aujourd'hui : ${weeklyStats[getTodayKey()] || 0}`,
                `Today: ${weeklyStats[getTodayKey()] || 0}`,
                `اليوم: ${weeklyStats[getTodayKey()] || 0}`
              )}
            </span>
          </div>
          <div className="grid grid-cols-7 items-end gap-2 pt-2">
            {DAY_KEYS.map((day, idx) => {
              const count = weeklyStats[day] || 0;
              const heightPct = Math.max(12, Math.round((count / maxWeekly) * 100));
              const isToday = day === getTodayKey();
              return (
                <div key={day} className="flex flex-col items-center gap-1.5">
                  <span className="font-mono-tabular text-[11px] text-zinc-500">{count}</span>
                  <div className="flex h-20 w-full items-end rounded bg-zinc-100 p-1 dark:bg-zinc-900">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-sm transition-all ${
                        isToday ? 'bg-orange-400' : 'bg-zinc-400/70 dark:bg-zinc-600'
                      }`}
                    />
                  </div>
                  <span className={`text-xs ${isToday ? 'font-semibold text-orange-600 dark:text-orange-400' : 'text-zinc-500'}`}>
                    {dayLabels[idx]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
