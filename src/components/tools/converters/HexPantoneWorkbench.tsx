'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Copy,
  Check,
  Trash2,
  ClipboardPaste,
  AlertCircle,
  Pipette,
  Layers,
} from 'lucide-react';
import { findNearestPantone, hexToRgb, PantoneMatchResult } from '@/lib/tools/data/pantoneColors';

interface HexPantoneWorkbenchProps {
  initialHex?: string;
}

const PRESET_COLORS = [
  { name: 'Flame Orange', hex: '#FF8A00' },
  { name: 'Sky Cyan', hex: '#00B4D8' },
  { name: 'Coca-Cola Red', hex: '#F40000' },
  { name: 'Tiffany Blue', hex: '#0ABAB5' },
  { name: 'Royal Navy', hex: '#002D62' },
  { name: 'Emerald Gem', hex: '#00965E' },
  { name: 'Ultra Violet', hex: '#582C83' },
  { name: 'Golden Sun', hex: '#FFCD00' },
];

export function HexPantoneWorkbench({ initialHex = '#FF8A00' }: HexPantoneWorkbenchProps) {
  const [hexInput, setHexInput] = useState<string>(initialHex);
  const [matches, setMatches] = useState<PantoneMatchResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [execTimeMs, setExecTimeMs] = useState<number>(0);

  const resolvePantone = useCallback((hex: string) => {
    const clean = hex.trim().replace(/^#/, '');
    if (!clean) {
      setMatches([]);
      setError(null);
      return;
    }

    const t0 = performance.now();
    const rgb = hexToRgb(clean);
    if (!rgb) {
      setError(`Invalid Hex color "${hex}". Enter a valid 3 or 6 digit hex code (e.g. #FF5733).`);
      setMatches([]);
      return;
    }

    setError(null);
    const results = findNearestPantone(`#${clean}`, 5);
    setMatches(results);
    setExecTimeMs(Math.round((performance.now() - t0) * 100) / 100);
  }, []);

  useEffect(() => {
    resolvePantone(hexInput);
  }, [hexInput, resolvePantone]);

  const handleClear = () => {
    setHexInput('');
    setMatches([]);
    setError(null);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setHexInput(text.trim());
    } catch {
      // Fallback
    }
  };

  const handleCopyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(id);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      // Fallback
    }
  };

  const handleCopySummary = async () => {
    if (matches.length === 0) return;
    const best = matches[0];
    const summary = `Hex: ${formatHex(hexInput)} -> Best Pantone Match: ${best.pantone.name} (${best.pantone.code})
Pantone Hex: ${best.pantone.hex}
RGB: rgb(${best.pantone.rgb.join(', ')})
CMYK: cmyk(${best.pantone.cmyk.join('%, ')}%)
Match Fidelity: ${best.similarity}% (Delta-E: ${best.deltaE})`;

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      // Fallback
    }
  };

  const formatHex = (val: string) => {
    const clean = val.replace(/^#/, '').trim();
    return clean ? `#${clean.toUpperCase()}` : '';
  };

  const primaryMatch = matches.length > 0 ? matches[0] : null;
  const inputRgb = hexToRgb(hexInput);
  const normalizedHex = inputRgb
    ? `#${inputRgb.map((c) => c.toString(16).padStart(2, '0')).join('')}`.toUpperCase()
    : '#000000';

  return (
    <div className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07090f] overflow-hidden">
      {/* Top Header & Palette Presets */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#090d16] px-4 sm:px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-semibold text-slate-900 dark:text-white">
            Hex to Pantone matcher
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
            Coated swatch lookup
          </span>
        </div>

        {/* Preset Quick-Click Chips */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1 hidden sm:inline">
            Samples:
          </span>
          {PRESET_COLORS.map((preset) => (
            <button
              key={preset.hex}
              type="button"
              onClick={() => setHexInput(preset.hex)}
              title={preset.name}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-[#FF8A00]/70 hover:text-[#FF8A00] transition-colors duration-150 cursor-pointer"
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/15"
                style={{ backgroundColor: preset.hex }}
              />
              <span className="hidden md:inline">{preset.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Dual-Pane Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
        {/* Left Column: Hex Input & Controls */}
        <div className="lg:col-span-5 p-4 sm:p-5 flex flex-col justify-between bg-white dark:bg-[#07090f]">
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-slate-900 dark:text-white">
                Input Hex color
              </label>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePaste}
                  title="Paste hex from clipboard"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors duration-150 cursor-pointer"
                >
                  <ClipboardPaste className="h-3 w-3 text-[#FF8A00]" />
                  <span>Paste</span>
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  title="Clear input"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:text-rose-600 dark:hover:text-rose-400 px-2.5 py-1 text-xs font-medium text-slate-500 dark:text-slate-400 transition-colors duration-150 cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {/* Hex Input Box with Integrated Native Color Picker */}
            <div className="relative flex items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#05070c] px-3 py-2 focus-within:border-[#FF8A00]">
              <div className="relative mr-3 flex items-center justify-center shrink-0">
                <input
                  type="color"
                  value={inputRgb ? normalizedHex : '#000000'}
                  onChange={(e) => setHexInput(e.target.value.toUpperCase())}
                  className="absolute inset-0 z-10 opacity-0 w-8 h-8 cursor-pointer"
                  title="Click to open color picker"
                />
                <div
                  className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center"
                  style={{ backgroundColor: inputRgb ? normalizedHex : '#94a3b8' }}
                >
                  <Pipette className="h-3.5 w-3.5 text-white drop-shadow" />
                </div>
              </div>

              <input
                type="text"
                value={hexInput}
                onChange={(e) => setHexInput(e.target.value)}
                placeholder="#FF8A00 or 3b82f6..."
                maxLength={9}
                spellCheck={false}
                className="w-full bg-transparent font-mono text-base font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
              />
            </div>

            {error && (
              <div className="mt-3 flex items-start gap-2 rounded-lg bg-rose-50 dark:bg-rose-950/20 border border-rose-500/25 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-500" />
                <span>{error}</span>
              </div>
            )}

            {/* Input Color Breakdown */}
            {inputRgb && (
              <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#05070c] p-4 text-xs font-mono space-y-2.5">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400 font-sans">Normalized Hex</span>
                  <span className="font-semibold text-slate-900 dark:text-white tabular-nums">{normalizedHex}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400 font-sans">RGB channels</span>
                  <span className="text-slate-900 dark:text-white tabular-nums">rgb({inputRgb.join(', ')})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400 font-sans">Lookup time</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold tabular-nums">{execTimeMs} ms</span>
                </div>
              </div>
            )}
          </div>

          <p className="mt-6 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Matches calibrated against coated Pantone Matching System (PMS) swatches in your browser.
          </p>
        </div>

        {/* Right Column: Visual Swatches & Matched Pantone Card */}
        <div className="lg:col-span-7 p-4 sm:p-5 bg-slate-50/30 dark:bg-[#06080f] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 gap-2">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Closest PMS match and comparison
              </h2>

              {primaryMatch && (
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF8A00] hover:bg-[#e87d00] text-slate-950 px-3 py-1.5 text-xs font-bold transition-colors duration-150 cursor-pointer"
                >
                  {copiedAll ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy report</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {primaryMatch && inputRgb ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {/* Input Swatch */}
                <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07090f]">
                  <div
                    className="h-24 w-full transition-colors duration-150"
                    style={{ backgroundColor: normalizedHex }}
                  />
                  <div className="p-4">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Input color
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums font-mono">
                      {normalizedHex}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                      rgb({inputRgb.join(', ')})
                    </p>
                  </div>
                </div>

                {/* Matched Pantone Swatch */}
                <div className="overflow-hidden rounded-xl border border-[#FF8A00]/60 bg-white dark:bg-[#07090f] relative">
                  <div className="absolute top-2.5 right-2.5 z-10">
                    <span className="inline-flex items-center rounded-full bg-slate-900/85 text-white px-2.5 py-0.5 text-xs font-semibold tabular-nums">
                      {primaryMatch.similarity}% match
                    </span>
                  </div>

                  <div
                    className="h-24 w-full transition-colors duration-150"
                    style={{ backgroundColor: primaryMatch.pantone.hex }}
                  />
                  <div className="p-4">
                    <span className="text-xs font-semibold text-[#FF8A00]">
                      Closest PMS match
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      {primaryMatch.pantone.code}
                    </h3>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      {primaryMatch.pantone.name}
                    </p>

                    <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-500 dark:text-slate-400">Hex {primaryMatch.pantone.hex}</span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(primaryMatch.pantone.code, 'primary')}
                        className="font-sans font-semibold text-[#FF8A00] hover:underline cursor-pointer"
                      >
                        {copiedCode === 'primary' ? 'Copied' : 'Copy PMS'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-800 p-8 text-center text-slate-400">
                <Layers className="h-7 w-7 mx-auto mb-2 text-slate-400" />
                <p className="text-xs">Enter a Hex code on the left to preview matching PMS swatches.</p>
              </div>
            )}

            {/* Runner-up Matches */}
            {matches.length > 1 && (
              <div>
                <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2.5">
                  Alternative coated shades
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {matches.slice(1).map((m, idx) => (
                    <div
                      key={m.pantone.code}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07090f] p-2.5 text-xs hover:border-[#FF8A00]/60 transition-colors duration-150"
                    >
                      <div
                        className="h-9 w-9 rounded-lg shrink-0 border border-black/10"
                        style={{ backgroundColor: m.pantone.hex }}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-slate-900 dark:text-white truncate">
                            {m.pantone.code}
                          </span>
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                            {m.similarity}%
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate font-mono">
                          {m.pantone.hex}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText(m.pantone.code, `alt-${idx}`)}
                        className="text-xs font-medium text-slate-500 hover:text-[#FF8A00] p-2 min-h-[36px] min-w-[36px] flex items-center justify-center rounded cursor-pointer transition-colors duration-150"
                        title="Copy PMS code"
                      >
                        {copiedCode === `alt-${idx}` ? 'Copied' : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {primaryMatch && (
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              <span>RGB: {primaryMatch.pantone.rgb.join(', ')}</span>
              <span>CMYK: {primaryMatch.pantone.cmyk.join('%, ')}%</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
