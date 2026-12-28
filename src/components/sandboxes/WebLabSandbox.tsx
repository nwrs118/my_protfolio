import React, { useMemo, useRef, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { Language, tr } from '../../data/portfolioData';

type LabTab = 'barcode' | 'calculator' | 'rgb' | 'diamond';

// Deterministic bar pattern encoder (Code-39 inspired clean SVG representation)
const CODE_PATTERNS: Record<string, string> = {
  '0': '101001101101',
  '1': '110100101011',
  '2': '101100101011',
  '3': '110110010101',
  '4': '101001101011',
  '5': '110100110101',
  '6': '101100110101',
  '7': '101001011011',
  '8': '110100101101',
  '9': '101100101101',
  A: '110101001011',
  B: '101101001011',
  C: '110110100101',
  D: '101011001011',
  E: '110101100101',
  F: '101101100101',
  G: '101010011011',
  H: '110101001101',
  I: '101101001101',
  J: '101011001101',
  K: '110101010011',
  L: '101101010011',
  M: '110110101001',
  N: '101011010011',
  O: '110101101001',
  P: '101101101001',
  Q: '101010110011',
  R: '110101011001',
  S: '101101011001',
  T: '101011011001',
  U: '110010101011',
  V: '100110101011',
  W: '110011010101',
  X: '100101101011',
  Y: '110010110101',
  Z: '100110110101',
  '-': '100101011011',
  '.': '110010101101',
  ' ': '100110101101',
  '*': '100101101101',
};

function encodeBarcode(input: string): string {
  const clean = input.toUpperCase().replace(/[^A-Z0-9\-. ]/g, '') || 'NEURVA-2025';
  const wrapped = `*${clean}*`;
  return wrapped
    .split('')
    .map((ch) => `${CODE_PATTERNS[ch] || CODE_PATTERNS['-']}0`)
    .join('');
}

// Safe recursive-descent arithmetic parser (no eval / Function)
function safeEvaluate(expr: string): string {
  const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/\s+/g, '');
  if (!sanitized || !/^[0-9+\-*/.()]+$/.test(sanitized)) {
    return 'Erreur';
  }
  let pos = 0;

  const parseExpression = (): number => {
    let val = parseTerm();
    while (pos < sanitized.length && (sanitized[pos] === '+' || sanitized[pos] === '-')) {
      const op = sanitized[pos++];
      const right = parseTerm();
      val = op === '+' ? val + right : val - right;
    }
    return val;
  };

  const parseTerm = (): number => {
    let val = parseFactor();
    while (pos < sanitized.length && (sanitized[pos] === '*' || sanitized[pos] === '/')) {
      const op = sanitized[pos++];
      const right = parseFactor();
      if (op === '/' && right === 0) throw new Error('Div0');
      val = op === '*' ? val * right : val / right;
    }
    return val;
  };

  const parseFactor = (): number => {
    if (sanitized[pos] === '+' || sanitized[pos] === '-') {
      const sign = sanitized[pos++] === '-' ? -1 : 1;
      return sign * parseFactor();
    }
    if (sanitized[pos] === '(') {
      pos++;
      const val = parseExpression();
      if (sanitized[pos] === ')') pos++;
      return val;
    }
    const start = pos;
    while (pos < sanitized.length && /[0-9.]/.test(sanitized[pos])) pos++;
    if (start === pos) throw new Error('Syntax');
    const num = Number(sanitized.slice(start, pos));
    if (Number.isNaN(num)) throw new Error('NaN');
    return num;
  };

  try {
    const result = parseExpression();
    if (pos !== sanitized.length || !Number.isFinite(result)) return 'Erreur';
    return String(Number(result.toFixed(6)));
  } catch {
    return 'Erreur';
  }
}

export const WebLabSandbox: React.FC<{ lang: Language }> = ({ lang }) => {
  const [tab, setTab] = useState<LabTab>('barcode');

  // 1. Barcode State
  const [barcodeText, setBarcodeText] = useState('NEURVA-2025');
  const svgRef = useRef<SVGSVGElement | null>(null);
  const bits = useMemo(() => encodeBarcode(barcodeText), [barcodeText]);

  const downloadBarcodeSvg = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgRef.current);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `barcode-${barcodeText || 'neurva'}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // 2. Calculator State
  const [calcExpr, setCalcExpr] = useState('24 × 5 + 8');
  const [calcResult, setCalcResult] = useState('128');

  const handleCalcPress = (val: string) => {
    if (val === 'C') {
      setCalcExpr('');
      setCalcResult('0');
    } else if (val === '⌫') {
      setCalcExpr((prev) => prev.slice(0, -1));
    } else if (val === '=') {
      setCalcResult(safeEvaluate(calcExpr));
    } else {
      setCalcExpr((prev) => prev + val);
    }
  };

  // 3. RGB Studio State
  const [rgb, setRgb] = useState({ r: 217, g: 155, b: 6 });
  const [copiedHex, setCopiedHex] = useState(false);

  const hexCode = `#${[rgb.r, rgb.g, rgb.b]
    .map((n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()}`;

  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  const bestTextColor = luminance > 0.56 ? '#09090B' : '#FAFAFA';

  const copyHex = () => {
    navigator.clipboard?.writeText(hexCode);
    setCopiedHex(true);
    setTimeout(() => setCopiedHex(false), 1500);
  };

  // 4. Diamond Pattern State (from tp1ex3.html)
  const [diamondSize, setDiamondSize] = useState(7);
  const [diamondChar, setDiamondChar] = useState('*');
  const diamondLines = useMemo(() => {
    const n = diamondSize % 2 === 0 ? diamondSize + 1 : diamondSize;
    const mid = Math.floor(n / 2);
    const rows: string[] = [];
    for (let i = 0; i < n; i++) {
      const dist = Math.abs(mid - i);
      const stars = n - dist * 2;
      rows.push(' '.repeat(dist) + diamondChar.repeat(stars));
    }
    return rows;
  }, [diamondSize, diamondChar]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
        {([
          ['barcode', tr(lang, 'Code-barres SVG', 'SVG Barcode', 'باركود SVG')],
          ['calculator', tr(lang, 'Calculatrice', 'Calculator', 'حاسبة')],
          ['rgb', tr(lang, 'Studio RGB', 'RGB Studio', 'استوديو RGB')],
          ['diamond', tr(lang, 'Étoile Diamant', 'Diamond Algo', 'معيّن هندسي')],
        ] as [LabTab, string][]).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
              tab === key
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'barcode' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              maxLength={20}
              value={barcodeText}
              onChange={(e) => setBarcodeText(e.target.value.toUpperCase())}
              placeholder="NEURVA-2025"
              className="font-mono-tabular flex-1 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 focus:border-orange-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
            <button
              type="button"
              onClick={downloadBarcodeSvg}
              className="inline-flex items-center gap-2 rounded-lg bg-orange-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-orange-300"
            >
              <Download className="h-4 w-4" />
              {tr(lang, 'Exporter SVG', 'Export SVG', 'تصدير SVG')}
            </button>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${bits.length * 2 + 24} 110`}
              className="h-32 w-full max-w-lg"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="100%" height="100%" fill="#FFFFFF" />
              {bits.split('').map((bit, idx) =>
                bit === '1' ? (
                  <rect key={idx} x={12 + idx * 2} y={10} width={2} height={70} fill="#09090B" />
                ) : null
              )}
              <text
                x="50%"
                y="98"
                textAnchor="middle"
                fill="#09090B"
                fontFamily="monospace"
                fontSize="13"
                letterSpacing="4"
              >
                {barcodeText || 'NEURVA-2025'}
              </text>
            </svg>
          </div>
        </div>
      )}

      {tab === 'calculator' && (
        <div className="mx-auto max-w-sm rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 rounded-xl border border-zinc-200 bg-white p-4 text-right dark:border-zinc-800 dark:bg-zinc-950">
            <div className="font-mono-tabular min-h-5 text-xs text-zinc-500">{calcExpr || '0'}</div>
            <div className="font-mono-tabular mt-1 text-3xl font-bold text-zinc-950 dark:text-zinc-50">
              {calcResult}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              'C', '(', ')', '÷',
              '7', '8', '9', '×',
              '4', '5', '6', '-',
              '1', '2', '3', '+',
              '0', '.', '⌫', '=',
            ].map((btn) => {
              const isAccent = btn === '=';
              const isOp = ['÷', '×', '-', '+'].includes(btn);
              return (
                <button
                  key={btn}
                  type="button"
                  onClick={() => handleCalcPress(btn)}
                  className={`font-mono-tabular flex h-12 items-center justify-center rounded-lg text-base font-semibold transition-colors ${
                    isAccent
                      ? 'bg-orange-400 text-zinc-950 hover:bg-orange-300'
                      : isOp
                        ? 'bg-zinc-200 text-zinc-900 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700'
                        : 'border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {btn}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'rgb' && (
        <div className="grid gap-6 md:grid-cols-12">
          <div className="space-y-4 md:col-span-7">
            {(['r', 'g', 'b'] as const).map((channel) => {
              const labels = { r: 'Rouge (R)', g: 'Vert (G)', b: 'Bleu (B)' };
              const labelsEn = { r: 'Red (R)', g: 'Green (G)', b: 'Blue (B)' };
              const labelsAr = { r: 'أحمر (R)', g: 'أخضر (G)', b: 'أزرق (B)' };
              return (
                <div key={channel} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor={`rgb-${channel}`} className="font-medium text-zinc-700 dark:text-zinc-300">
                      {tr(lang, labels[channel], labelsEn[channel], labelsAr[channel])}
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={255}
                      value={rgb[channel]}
                      onChange={(e) =>
                        setRgb((prev) => ({
                          ...prev,
                          [channel]: Math.max(0, Math.min(255, Number(e.target.value) || 0)),
                        }))
                      }
                      className="font-mono-tabular w-16 rounded border border-zinc-200 bg-white px-2 py-1 text-right text-sm dark:border-zinc-700 dark:bg-zinc-900"
                    />
                  </div>
                  <input
                    id={`rgb-${channel}`}
                    type="range"
                    min={0}
                    max={255}
                    value={rgb[channel]}
                    onChange={(e) =>
                      setRgb((prev) => ({ ...prev, [channel]: Number(e.target.value) }))
                    }
                    className="w-full accent-orange-500"
                  />
                </div>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-4 md:col-span-5">
            <div
              style={{ backgroundColor: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, color: bestTextColor }}
              className="flex h-40 flex-col justify-between rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800"
            >
              <span className="font-mono-tabular text-xs font-medium uppercase tracking-widest opacity-80">
                {tr(lang, 'Aperçu Contraste', 'Contrast Preview', 'معاينة التباين')}
              </span>
              <div>
                <div className="font-mono-tabular text-2xl font-bold">{hexCode}</div>
                <div className="font-mono-tabular text-xs opacity-85">
                  rgb({rgb.r}, {rgb.g}, {rgb.b})
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={copyHex}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              {copiedHex ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              {copiedHex
                ? tr(lang, 'Code copié', 'Copied', 'تم النسخ')
                : tr(lang, `Copier ${hexCode}`, `Copy ${hexCode}`, `نسخ ${hexCode}`)}
            </button>
          </div>
        </div>
      )}

      {tab === 'diamond' && (
        <div className="grid gap-6 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {tr(lang, `Taille impaire : ${diamondSize}`, `Odd Size: ${diamondSize}`, `الحجم الفردي: ${diamondSize}`)}
              </label>
              <input
                type="range"
                min={3}
                max={17}
                step={2}
                value={diamondSize}
                onChange={(e) => setDiamondSize(Number(e.target.value))}
                className="w-full accent-orange-500"
              />
            </div>
            <div>
              <span className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {tr(lang, 'Symbole géométrique', 'Pattern Glyph', 'الرمز الهندسي')}
              </span>
              <div className="flex gap-2">
                {['*', '◆', '+', '•'].map((glyph) => (
                  <button
                    key={glyph}
                    type="button"
                    onClick={() => setDiamondChar(glyph)}
                    className={`h-10 w-10 rounded-lg border font-mono text-base font-bold ${
                      diamondChar === glyph
                        ? 'border-orange-500 bg-orange-400/20 text-orange-600 dark:text-orange-400'
                        : 'border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                    }`}
                  >
                    {glyph}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-950 p-6 md:col-span-7 dark:border-zinc-800">
            <pre className="font-mono-tabular text-sm leading-5 tracking-[0.2em] text-orange-400">
              {diamondLines.join('\n')}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
