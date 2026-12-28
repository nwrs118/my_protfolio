import React from 'react';
import { ProjectThumbnailId } from '../data/portfolioData';

export const ProjectThumbnail: React.FC<{ id: ProjectThumbnailId }> = ({ id }) => {
  switch (id) {
    case 'memory':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-slate-100/90 p-6 dark:bg-zinc-900">
          <div className="grid w-full max-w-[260px] grid-cols-4 gap-2.5">
            {['🐶', '?', '🦁', '?', '?', '🐼', '?', '🦁', '🐼', '?', '🐶', '?'].map((cell, i) => {
              const matched = cell === '🦁';
              const revealed = cell !== '?';
              return (
                <div
                  key={i}
                  className={`flex aspect-square items-center justify-center rounded-lg border text-lg font-semibold transition-transform ${
                    matched
                      ? 'border-orange-500/60 bg-orange-400/20 text-zinc-900 dark:text-zinc-50'
                      : revealed
                        ? 'border-zinc-300 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100'
                        : 'border-zinc-200 bg-zinc-200/70 text-zinc-400 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-500'
                  }`}
                >
                  {cell}
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'snake':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-zinc-950 p-6">
          <svg viewBox="0 0 220 140" className="h-full max-h-[160px] w-full max-w-[240px]">
            <defs>
              <pattern id="snakeGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="220" height="140" rx="10" fill="url(#snakeGrid)" stroke="rgba(255,255,255,0.12)" />
            {/* Snake body */}
            <rect x="44" y="64" width="14" height="14" rx="4" fill="#F97316" opacity="0.35" />
            <rect x="64" y="64" width="14" height="14" rx="4" fill="#F97316" opacity="0.5" />
            <rect x="84" y="64" width="14" height="14" rx="4" fill="#F97316" opacity="0.7" />
            <rect x="104" y="64" width="14" height="14" rx="4" fill="#F97316" opacity="0.85" />
            <rect x="104" y="44" width="14" height="14" rx="4" fill="#F97316" />
            {/* Obstacle */}
            <rect x="144" y="84" width="14" height="14" rx="3" fill="#52525B" />
            {/* Golden & regular food */}
            <circle cx="171" cy="51" r="6" fill="#EF4444" />
            <circle cx="71" cy="111" r="6" fill="#F97316" />
          </svg>
        </div>
      );

    case 'tictactoe':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-slate-100/90 p-6 dark:bg-zinc-900">
          <div className="grid w-full max-w-[170px] grid-cols-3 gap-2">
            {['X', 'O', 'X', '', 'X', 'O', 'O', '', 'X'].map((mark, i) => {
              const winCell = i === 0 || i === 4 || i === 8;
              return (
                <div
                  key={i}
                  className={`flex aspect-square items-center justify-center rounded-lg border font-display text-lg font-bold ${
                    winCell
                      ? 'border-orange-500/70 bg-orange-400/20 text-orange-600 dark:text-orange-400'
                      : 'border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                  }`}
                >
                  {mark}
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'pomodoro':
      return (
        <div className="relative flex h-full w-full items-center justify-center gap-6 bg-slate-100/90 p-6 dark:bg-zinc-900">
          <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="42" stroke="currentColor" className="text-zinc-200 dark:text-zinc-800" strokeWidth="6" fill="none" />
              <circle
                cx="50"
                cy="50"
                r="42"
                stroke="#EA580C"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
                strokeDasharray="263.89"
                strokeDashoffset="66"
              />
            </svg>
            <span className="font-mono-tabular absolute text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              25:00
            </span>
          </div>
          <div className="hidden w-36 space-y-2 sm:block">
            <div className="h-2.5 w-full rounded bg-zinc-300 dark:bg-zinc-700" />
            <div className="h-2.5 w-4/5 rounded bg-orange-500/50" />
            <div className="h-2.5 w-3/5 rounded bg-zinc-300 dark:bg-zinc-700" />
          </div>
        </div>
      );

    case 'pixeleater':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-zinc-950 p-6">
          <div className="grid grid-cols-7 gap-1.5">
            {[
              0, 1, 2, 2, 2, 1, 0,
              1, 2, 3, 2, 3, 2, 1,
              2, 2, 2, 2, 2, 2, 2,
              2, 1, 2, 2, 2, 1, 2,
              0, 2, 1, 1, 1, 2, 0,
              0, 0, 2, 2, 2, 0, 0,
            ].map((val, idx) => (
              <div
                key={idx}
                className={`h-4 w-4 rounded-sm ${
                  val === 3
                    ? 'bg-orange-400'
                    : val === 2
                      ? 'bg-emerald-400/80'
                      : val === 1
                        ? 'bg-sky-400/60'
                        : 'bg-zinc-900'
                }`}
              />
            ))}
          </div>
        </div>
      );

    case 'weblab':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-slate-100/90 p-6 dark:bg-zinc-900">
          <div className="flex w-full max-w-[230px] flex-col items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex h-10 w-full items-end justify-center gap-1">
              {[3, 1, 2, 4, 1, 3, 1, 2, 4, 2, 1, 3, 2, 1, 4, 1, 2, 3].map((w, idx) => (
                <div
                  key={idx}
                  style={{ width: `${w * 2}px` }}
                  className="h-full bg-zinc-900 dark:bg-zinc-100"
                />
              ))}
            </div>
            <span className="font-mono-tabular text-[11px] tracking-[0.22em] text-zinc-500">
              NEURVA-2025
            </span>
          </div>
        </div>
      );

    case 'atmosphere':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-zinc-950 p-6">
          <div className="flex w-full max-w-[270px] flex-col justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/90 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-orange-400">
                Mainframe · GitHub
              </span>
              <span className="h-2 w-2 rounded-full bg-orange-400" />
            </div>
            <div className="font-display text-2xl font-bold tracking-tight text-white">
              atmosphere<span className="text-orange-400">.</span>
            </div>
            <div className="flex gap-1.5">
              <span className="h-1.5 w-12 rounded-full bg-orange-400" />
              <span className="h-1.5 w-8 rounded-full bg-zinc-700" />
              <span className="h-1.5 w-5 rounded-full bg-zinc-800" />
            </div>
          </div>
        </div>
      );

    case 'evernote-ai':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-slate-100/90 p-6 dark:bg-zinc-900">
          <div className="grid w-full max-w-[240px] grid-cols-12 gap-2 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="col-span-4 space-y-2 border-r border-zinc-100 pr-2 dark:border-zinc-800">
              <div className="h-2 w-full rounded bg-emerald-500/70" />
              <div className="h-1.5 w-4/5 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-1.5 w-3/5 rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
            <div className="col-span-8 space-y-2 pl-1">
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  EVERNOTE-AI
                </span>
                <span className="h-2 w-2 rounded-full bg-orange-400" />
              </div>
              <div className="h-2 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-2 w-5/6 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-2 w-2/3 rounded bg-orange-400/50" />
            </div>
          </div>
        </div>
      );

    case 'airay-app':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-slate-100/90 p-6 dark:bg-zinc-900">
          <div className="w-full max-w-[240px] rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2.5 flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-zinc-800">
              <span className="font-display text-xs font-bold text-zinc-900 dark:text-zinc-100">
                Airay Calendar
              </span>
              <span className="font-mono-tabular text-[10px] text-orange-600 dark:text-orange-400">
                Electron
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center font-mono-tabular text-[9px] text-zinc-500">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex h-5 items-center justify-center rounded ${
                    i === 8
                      ? 'bg-orange-400 font-bold text-zinc-950'
                      : 'bg-slate-100/90 dark:bg-zinc-900'
                  }`}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
  }
};
