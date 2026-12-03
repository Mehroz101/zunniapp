'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Copy,
  Check,
  Trash2,
  ClipboardPaste,
  ArrowRightLeft,
  AlertCircle,
} from 'lucide-react';
import { convertAsciiToHex, convertHexToAscii, AsciiToHexOptions } from '@/lib/tools/engines/utilityConverters';

interface AsciiHexWorkbenchProps {
  initialInput?: string;
}

export function AsciiHexWorkbench({
  initialInput = 'Hello, World!',
}: AsciiHexWorkbenchProps) {
  const [direction, setDirection] = useState<'ascii-to-hex' | 'hex-to-ascii'>('ascii-to-hex');
  const [input, setInput] = useState<string>(initialInput);
  const [output, setOutput] = useState<string>('');
  const [delimiter, setDelimiter] = useState<AsciiToHexOptions['delimiter']>('space');
  const [letterCase, setLetterCase] = useState<AsciiToHexOptions['letterCase']>('lowercase');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [byteCount, setByteCount] = useState<number>(0);
  const [execTimeMs, setExecTimeMs] = useState<number>(0);

  const performConversion = useCallback((val: string, dir: 'ascii-to-hex' | 'hex-to-ascii', delim: any, lCase: any) => {
    if (!val) {
      setOutput('');
      setError(null);
      setByteCount(0);
      return;
    }

    const t0 = performance.now();
    try {
      if (dir === 'ascii-to-hex') {
        const res = convertAsciiToHex(val, { delimiter: delim, letterCase: lCase });
        setOutput(res.output);
        setByteCount(res.byteCount);
        setError(null);
      } else {
        const res = convertHexToAscii(val);
        setOutput(res.output);
        setByteCount(res.byteCount);
        setError(null);
      }
      setExecTimeMs(Math.round((performance.now() - t0) * 100) / 100);
    } catch (err: any) {
      setError(err?.message || 'Conversion failed. Please verify your input.');
      setOutput('');
    }
  }, []);

  useEffect(() => {
    performConversion(input, direction, delimiter, letterCase);
  }, [input, direction, delimiter, letterCase, performConversion]);

  const handleClear = () => {
    setInput('');
    setOutput('');
    setError(null);
    setByteCount(0);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInput(text);
      }
    } catch {
      // Fallback
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleSwapDirection = () => {
    const nextDir = direction === 'ascii-to-hex' ? 'hex-to-ascii' : 'ascii-to-hex';
    setDirection(nextDir);
    if (output) {
      setInput(output);
    }
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07090f] overflow-hidden">
      {/* Top Workbench Header & Format Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#090d16] px-4 sm:px-5 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSwapDirection}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-[#FF8A00]/70 hover:text-[#FF8A00] transition-colors duration-150 cursor-pointer"
          >
            <ArrowRightLeft className="h-3.5 w-3.5 text-[#FF8A00]" />
            <span>
              {direction === 'ascii-to-hex' ? 'ASCII to Hex' : 'Hex to ASCII'}
            </span>
          </button>

          <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
            UTF-8 character encoding
          </span>
        </div>

        {direction === 'ascii-to-hex' && (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <label className="font-medium text-slate-600 dark:text-slate-400">
                Delimiter
              </label>
              <select
                value={delimiter}
                onChange={(e) => setDelimiter(e.target.value as any)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs text-slate-800 dark:text-slate-200 font-medium focus:border-[#FF8A00] focus:outline-none cursor-pointer"
              >
                <option value="space">Space (48 65)</option>
                <option value="none">None (4865)</option>
                <option value="comma">Comma (48, 65)</option>
                <option value="prefix-0x">0x Prefix (0x48 0x65)</option>
                <option value="prefix-slash-x">\x Prefix (\x48\x65)</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <label className="font-medium text-slate-600 dark:text-slate-400">
                Case
              </label>
              <select
                value={letterCase}
                onChange={(e) => setLetterCase(e.target.value as any)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs text-slate-800 dark:text-slate-200 font-medium focus:border-[#FF8A00] focus:outline-none cursor-pointer"
              >
                <option value="lowercase">lowercase (6a)</option>
                <option value="uppercase">UPPERCASE (6A)</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Dual-Pane Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
        {/* Left Pane: Input */}
        <div className="flex flex-col p-4 sm:p-5 bg-white dark:bg-[#07090f]">
          <div className="flex items-center justify-between mb-3 gap-2">
            <div className="flex items-baseline gap-2.5">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                {direction === 'ascii-to-hex' ? 'ASCII / UTF-8 text' : 'Hexadecimal input'}
              </h2>
              <span className="text-xs font-mono text-slate-400 dark:text-slate-500 tabular-nums">
                {input.length} chars
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePaste}
                title="Paste from clipboard"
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

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              direction === 'ascii-to-hex'
                ? 'Type or paste ASCII / UTF-8 text here (e.g. Hello World, 123, symbols)...'
                : 'Paste hex string (e.g. 48 65 6c 6c 6f or 0x48 0x65)...'
            }
            rows={12}
            spellCheck={false}
            className="w-full flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#05070c] p-4 font-mono text-[15px] sm:text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-[#FF8A00] focus:outline-none leading-relaxed min-h-[260px]"
          />

          {error && (
            <div className="mt-3 flex items-start gap-2 rounded-lg bg-rose-50 dark:bg-rose-950/20 border border-rose-500/25 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-500" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Right Pane: Output */}
        <div className="flex flex-col p-4 sm:p-5 bg-slate-50/30 dark:bg-[#06080f]">
          <div className="flex items-center justify-between mb-3 gap-2">
            <div className="flex items-center gap-2.5">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                {direction === 'ascii-to-hex' ? 'Hexadecimal output' : 'Decoded text'}
              </h2>
              {byteCount > 0 && (
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {byteCount} bytes
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              disabled={!output}
              className="rounded-lg bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-200 dark:text-slate-950 px-3 py-1.5 text-xs font-semibold transition-colors duration-150 disabled:opacity-40 cursor-pointer inline-flex items-center gap-1.5"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <textarea
            readOnly
            value={output}
            placeholder="Hexadecimal output will update as you type..."
            rows={12}
            spellCheck={false}
            className="w-full flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#05070c] p-4 font-mono text-[15px] sm:text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none leading-relaxed min-h-[260px]"
          />
        </div>
      </div>

      {/* Bottom Status Strip */}
      <div className="px-4 sm:px-5 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#090d16] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>Runs directly in your browser without saving input.</span>
        {execTimeMs > 0 && (
          <span className="font-mono tabular-nums">{execTimeMs} ms</span>
        )}
      </div>
    </div>
  );
}
