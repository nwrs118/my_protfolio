import React, { useMemo, useState } from 'react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { Eye, EyeOff } from 'lucide-react';
import { Language, SKILL_RADAR_DATA, tr } from '../data/portfolioData';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value?: number;
    dataKey?: string;
    payload?: {
      subject: string;
      level: number;
      target: number;
      stack: string;
    };
  }>;
  lang: Language;
}

const RadarTooltip: React.FC<CustomTooltipProps> = ({ active, payload, lang }) => {
  if (!active || !payload || payload.length === 0 || !payload[0].payload) {
    return null;
  }
  const item = payload[0].payload;
  return (
    <div className="max-w-[230px] rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
      <div className="font-display font-bold text-zinc-950 dark:text-zinc-50">{item.subject}</div>
      <div className="font-mono-tabular mt-1 flex items-center gap-3">
        <span className="text-orange-600 dark:text-orange-400">
          {tr(lang, 'Maîtrise', 'Current', 'المستوى الحالي')}: <strong>{item.level}%</strong>
        </span>
        <span className="text-zinc-500 dark:text-zinc-400">
          {tr(lang, 'Objectif', 'Target', 'الهدف')}: {item.target}%
        </span>
      </div>
      <div className="mt-1.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
        {item.stack}
      </div>
    </div>
  );
};

export const SkillsRadarChart: React.FC<{ lang: Language; dark: boolean }> = ({ lang, dark }) => {
  const [selectedId, setSelectedId] = useState<string>('frontend');
  const [showTarget, setShowTarget] = useState<boolean>(true);

  const chartData = useMemo(
    () =>
      SKILL_RADAR_DATA.map((item) => ({
        id: item.id,
        subject: item.axis[lang],
        level: item.level,
        target: item.target,
        stack: item.stack,
      })),
    [lang]
  );

  const activeAxis =
    SKILL_RADAR_DATA.find((item) => item.id === selectedId) || SKILL_RADAR_DATA[0];

  const gridStroke = dark ? '#27272A' : '#CBD5E1';
  const tickFill = dark ? '#D4D4D8' : '#1E293B';
  const radiusTickFill = dark ? '#71717A' : '#64748B';

  return (
    <div className="uiverse-card mb-8 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-5 dark:border-zinc-800/80">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-600 dark:text-orange-400">
            {tr(lang, 'Visualisation Radar', 'Radar Proficiency Matrix', 'مصفوفة المهارات التفاعلية')}
          </p>
          <h3 className="font-display mt-1 text-xl font-bold text-zinc-950 dark:text-zinc-50">
            {tr(
              lang,
              'Profil d’ingénierie : Frontend, Backend, UML & Architecture',
              'Engineering Balance: Frontend, Backend, UML & System Architecture',
              'توازن المهارات الهندسية: الواجهات، الخلفية، UML والأنظمة'
            )}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setShowTarget((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-orange-500/60 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
        >
          {showTarget ? (
            <Eye className="h-3.5 w-3.5 text-orange-500" />
          ) : (
            <EyeOff className="h-3.5 w-3.5 text-zinc-400" />
          )}
          {showTarget
            ? tr(lang, 'Masquer l’objectif', 'Hide Target Overlay', 'إخفاء الهدف')
            : tr(lang, 'Comparer avec objectif', 'Show Target Overlay', 'إظهار الهدف')}
        </button>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-12">
        {/* Left: Recharts Radar SVG */}
        <div className="h-[320px] w-full sm:h-[360px] lg:col-span-7">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="72%" data={chartData}>
              <PolarGrid stroke={gridStroke} />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: tickFill, fontSize: 12, fontWeight: 600 }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tickCount={5}
                tick={{ fill: radiusTickFill, fontSize: 10 }}
                axisLine={false}
              />
              {showTarget && (
                <Radar
                  name={tr(lang, 'Objectif', 'Target', 'الهدف')}
                  dataKey="target"
                  stroke={dark ? '#71717A' : '#A1A1AA'}
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  fill="transparent"
                />
              )}
              <Radar
                name={tr(lang, 'Maîtrise', 'Proficiency', 'المستوى')}
                dataKey="level"
                stroke="#EA580C"
                strokeWidth={2.5}
                fill="#F97316"
                fillOpacity={dark ? 0.24 : 0.3}
                activeDot={{ r: 5, fill: '#F97316', stroke: '#09090B', strokeWidth: 1.5 }}
              />
              <Tooltip content={<RadarTooltip lang={lang} />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Right: Interactive Axis Inspector */}
        <div className="space-y-4 lg:col-span-5">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {SKILL_RADAR_DATA.map((item) => {
              const isSelected = item.id === activeAxis.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-all ${
                    isSelected
                      ? 'border-orange-500/60 bg-orange-50/70 shadow-[0_2px_8px_-4px_rgba(249,115,22,0.22)] dark:bg-orange-400/10 dark:shadow-none'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700'
                  }`}
                >
                  <span
                    className={`text-sm font-medium ${
                      isSelected
                        ? 'font-semibold text-zinc-950 dark:text-zinc-50'
                        : 'text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {item.axis[lang]}
                  </span>
                  <span className="font-mono-tabular text-xs font-bold text-orange-600 dark:text-orange-400">
                    {item.level}%
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detail Readout for Focused Domain */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                {activeAxis.axis[lang]}
              </span>
              <span className="font-mono-tabular text-xs text-zinc-500">
                {activeAxis.level}% / {activeAxis.target}%
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {activeAxis.summary[lang]}
            </p>
            <p className="font-mono-tabular mt-2.5 text-[11px] font-medium text-slate-700 dark:text-orange-400">
              {activeAxis.stack}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
