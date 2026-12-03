'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import {
  Play,
  Copy,
  Check,
  Download,
  AlertCircle,
  Clock,
  Sliders,
  Trash2,
  Upload,
  ArrowRightLeft,
  FileCode,
} from 'lucide-react';
import { ToolDefinition, ToolExecutionResult } from '@/lib/tools/types';
import { executeToolServerAction } from '@/app/actions/executeToolAction';
import { ToolPreviewPanel } from './ToolPreviewPanel';

interface WorkbenchProps {
  tool: ToolDefinition;
}

export function Workbench({ tool }: WorkbenchProps) {
  const isDualInput = tool.slug === 'json-patch-applier';

  const defaultSampleParts = (tool.sampleInput || '').split(/\n---\n/);
  const initialInput1 = defaultSampleParts[0] || '';
  const initialInput2 = defaultSampleParts[1] || '';

  const [input1, setInput1] = useState<string>(initialInput1);
  const [input2, setInput2] = useState<string>(initialInput2);
  const [singleInput, setSingleInput] = useState<string>(tool.sampleInput || '');
  const [output, setOutput] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);

  const [options, setOptions] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    tool.options?.forEach((opt) => {
      initial[opt.id] = opt.defaultValue;
    });
    return initial;
  });

  const [copied, setCopied] = useState(false);
  const [telemetry, setTelemetry] = useState<ToolExecutionResult['telemetry'] | null>(null);
  const [error, setError] = useState<{ message: string; line?: number; column?: number } | null>(null);
  const [meta, setMeta] = useState<Record<string, any> | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const runIdRef = useRef(0);
  const optionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Stable ref for options to avoid stale closure
  const optionsRef = useRef(options);
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    return () => {
      if (optionTimerRef.current) clearTimeout(optionTimerRef.current);
    };
  }, []);

  const getCombinedInput = useCallback((): string => {
    if (isDualInput) {
      return `${input1.trim()}\n---\n${input2.trim()}`;
    }
    return singleInput;
  }, [isDualInput, input1, input2, singleInput]);

  const handleRun = useCallback(
    async (customInput?: string, customOptions?: Record<string, any>) => {
      if (optionTimerRef.current) {
        clearTimeout(optionTimerRef.current);
        optionTimerRef.current = null;
      }
      const rawPayload = customInput !== undefined ? customInput : getCombinedInput();
      const resolvedOptions = customOptions ?? optionsRef.current;
      const currentRunId = ++runIdRef.current;

      setIsRunning(true);
      setError(null);

      try {
        const res = await executeToolServerAction(tool.slug, rawPayload, resolvedOptions);
        if (currentRunId !== runIdRef.current) return;
        if (res.success) {
          setOutput(res.output);
          setTelemetry(res.telemetry);
          setMeta(res.meta || null);
          setError(null);
        } else {
          setError(res.error || { message: 'Conversion or validation failed' });
          setMeta(res.meta || null);
          if (res.output) setOutput(res.output);
          else setOutput('');
        }
      } catch (err: any) {
        if (currentRunId !== runIdRef.current) return;
        setError({
          message: err?.message || 'An unexpected runtime execution error occurred.',
        });
      } finally {
        if (currentRunId === runIdRef.current) {
          setIsRunning(false);
        }
      }
    },
    [tool.slug, getCombinedInput]
  );

  // Synchronize and auto-execute whenever tool.slug changes
  useEffect(() => {
    if (optionTimerRef.current) {
      clearTimeout(optionTimerRef.current);
      optionTimerRef.current = null;
    }
    const parts = (tool.sampleInput || '').split(/\n---\n/);
    setInput1(parts[0] || '');
    setInput2(parts[1] || '');
    setSingleInput(tool.sampleInput || '');
    setOutput('');
    setError(null);
    setTelemetry(null);
    setMeta(null);

    const initialOpts: Record<string, any> = {};
    tool.options?.forEach((opt) => {
      initialOpts[opt.id] = opt.defaultValue;
    });
    setOptions(initialOpts);
    optionsRef.current = initialOpts;

    if (tool.sampleInput) {
      handleRun(tool.sampleInput, initialOpts);
    }
  }, [tool.slug]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleOptionChange = (id: string, value: any, immediate = true) => {
    const updated = { ...optionsRef.current, [id]: value };
    setOptions(updated);
    optionsRef.current = updated;
    if (optionTimerRef.current) {
      clearTimeout(optionTimerRef.current);
      optionTimerRef.current = null;
    }
    if (immediate) {
      handleRun(undefined, updated);
    } else {
      optionTimerRef.current = setTimeout(() => {
        handleRun(undefined, updated);
      }, 280);
    }
  };

  const handleClear = () => {
    setInput1('');
    setInput2('');
    setSingleInput('');
    setOutput('');
    setError(null);
    setTelemetry(null);
    setMeta(null);
  };

  const handleLoadSample = () => {
    if (isDualInput) {
      const parts = (tool.sampleInput || '').split(/\n---\n/);
      setInput1(parts[0] || '');
      setInput2(parts[1] || '');
    } else {
      setSingleInput(tool.sampleInput || '');
    }
    handleRun(tool.sampleInput);
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const ext =
      tool.outputLanguage === 'json'
        ? 'json'
        : tool.outputLanguage === 'xml'
        ? 'xml'
        : tool.outputLanguage === 'html'
        ? 'html'
        : tool.outputLanguage === 'css'
        ? 'css'
        : tool.outputLanguage === 'typescript'
        ? 'ts'
        : tool.outputLanguage === 'markdown'
        ? 'md'
        : 'txt';
    a.download = `${tool.slug}-result.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (typeof text === 'string') {
        if (isDualInput) {
          setInput1(text);
        } else {
          setSingleInput(text);
        }
        handleRun(text);
      }
    };
    reader.readAsText(file);
    // Reset file input so same file can be re-uploaded
    e.target.value = '';
  };

  const handleCopyToInput = () => {
    if (!output) return;
    if (isDualInput) {
      setInput1(output);
    } else {
      setSingleInput(output);
    }
    handleRun(output);
  };

  // Keyboard shortcut listener: Ctrl+Enter or Cmd+Enter to run
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
    }
  };

  const currentInputLength = isDualInput ? input1.length + input2.length : singleInput.length;
  const currentLinesCount = (isDualInput ? input1 : singleInput).split(/\r?\n/).length;

  return (
    <div className="w-full">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileUpload}
        className="hidden"
        accept=".txt,.json,.xml,.html,.css,.js,.ts,.tsx,.jsx,.sql,.yaml,.yml,.csv,.svg,.md"
      />

      {/* Unified IDE Split-Pane Workbench */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07090f] overflow-hidden">
        {/* Top Command & Options Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#090d16]">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            {tool.options && tool.options.length > 0 ? (
              <>
                <div className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
                  <Sliders className="h-3.5 w-3.5 text-[#FF8A00]" />
                  <span>Options</span>
                </div>
                {tool.options.map((opt) => (
                  <div key={opt.id} className="flex items-center gap-2">
                    <label className="text-slate-600 dark:text-slate-400 font-medium">
                      {opt.label}
                    </label>
                    {opt.type === 'select' && (
                      <select
                        value={options[opt.id] ?? opt.defaultValue}
                        onChange={(e) => handleOptionChange(opt.id, e.target.value)}
                        className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-slate-900 dark:text-slate-100 outline-none focus:border-[#FF8A00] cursor-pointer"
                      >
                        {opt.choices?.map((choice) => (
                          <option key={choice} value={choice}>
                            {choice}
                          </option>
                        ))}
                      </select>
                    )}
                    {opt.type === 'boolean' && (
                      <input
                        type="checkbox"
                        checked={Boolean(options[opt.id] ?? opt.defaultValue)}
                        onChange={(e) => handleOptionChange(opt.id, e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-[#FF8A00] focus:ring-[#FF8A00] cursor-pointer"
                      />
                    )}
                    {opt.type === 'text' && (
                      <input
                        type="text"
                        value={options[opt.id] ?? opt.defaultValue}
                        onChange={(e) => handleOptionChange(opt.id, e.target.value, false)}
                        className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-slate-900 dark:text-slate-100 outline-none focus:border-[#FF8A00] min-w-[140px]"
                      />
                    )}
                  </div>
                ))}
              </>
            ) : (
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Paste input on the left and copy the result on the right.
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <kbd className="hidden sm:inline-block font-mono text-[11px] px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
              Ctrl + Enter
            </kbd>
            <button
              type="button"
              onClick={() => handleRun()}
              disabled={isRunning}
              className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-xl bg-[#FF8A00] hover:bg-[#e87d00] text-slate-950 px-4 py-2 text-xs font-bold transition-colors duration-150 disabled:opacity-50 cursor-pointer"
            >
              {isRunning ? (
                <>
                  <span className="h-3.5 w-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  <span>Running...</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Run Tool</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Two-Pane Editor Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-y lg:divide-y-0 divide-slate-200 dark:divide-slate-800 items-stretch">
          {/* Left Pane: Input */}
          <div className="flex flex-col min-w-0">
            <div className="flex items-center justify-between gap-2 px-4 py-3 sm:px-5 border-b border-slate-100 dark:border-slate-800/80 flex-wrap">
              <div className="flex items-baseline gap-2.5">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {tool.inputLabel || 'Input'}
                </h2>
                <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                  {currentLinesCount} lines, {currentInputLength} chars
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload a file to process"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors duration-150 cursor-pointer"
                >
                  <Upload className="h-3 w-3 text-[#FF8A00]" />
                  <span>Upload</span>
                </button>

                <button
                  type="button"
                  onClick={handleLoadSample}
                  title="Load sample input"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors duration-150 cursor-pointer"
                >
                  <FileCode className="h-3 w-3 text-[#FF8A00]" />
                  <span>Sample</span>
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

            <div className="p-4 sm:p-5 flex-1 flex flex-col">
              {isDualInput ? (
                <div className="space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5 flex justify-between items-center">
                      <span>Original JSON document</span>
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums">{input1.length} chars</span>
                    </div>
                    <textarea
                      value={input1}
                      onChange={(e) => {
                        setInput1(e.target.value);
                        setError(null);
                      }}
                      onKeyDown={handleKeyDown}
                      placeholder={`{\n  "title": "My Task",\n  "tags": ["personal"]\n}`}
                      rows={8}
                      spellCheck={false}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#05070c] p-4 font-mono text-[15px] sm:text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-[#FF8A00] focus:outline-none leading-relaxed min-h-[168px]"
                    />
                  </div>

                  <div>
                    <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5 flex justify-between items-center">
                      <span>RFC 6902 patch array</span>
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums">{input2.length} chars</span>
                    </div>
                    <textarea
                      value={input2}
                      onChange={(e) => {
                        setInput2(e.target.value);
                        setError(null);
                      }}
                      onKeyDown={handleKeyDown}
                      placeholder={`[\n  { "op": "add", "path": "/tags/-", "value": "work" },\n  { "op": "replace", "path": "/title", "value": "Finish Seeding" }\n]`}
                      rows={8}
                      spellCheck={false}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#05070c] p-4 font-mono text-[15px] sm:text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-[#FF8A00] focus:outline-none leading-relaxed min-h-[168px]"
                    />
                  </div>
                </div>
              ) : (
                <textarea
                  value={singleInput}
                  onChange={(e) => {
                    setSingleInput(e.target.value);
                    setError(null);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={tool.inputPlaceholder}
                  rows={18}
                  spellCheck={false}
                  className="w-full flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#05070c] p-4 font-mono text-[15px] sm:text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-[#FF8A00] focus:outline-none leading-relaxed min-h-[240px] sm:min-h-[380px]"
                />
              )}

              {/* Mobile Immediate Run Bar */}
              <div className="lg:hidden pt-3">
                <button
                  type="button"
                  onClick={() => handleRun()}
                  disabled={isRunning}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF8A00] hover:bg-[#e87d00] text-slate-950 px-5 py-2.5 text-xs font-bold transition-colors duration-150 disabled:opacity-50 cursor-pointer"
                >
                  {isRunning ? (
                    <>
                      <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Running...</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" />
                      <span>Run Tool</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Pane: Output */}
          <div className="flex flex-col min-w-0 bg-slate-50/30 dark:bg-[#06080f]">
            <div className="flex items-center justify-between gap-2 px-4 py-3 sm:px-5 border-b border-slate-100 dark:border-slate-800/80 flex-wrap">
              <div className="flex items-center gap-2.5">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {tool.outputLabel || 'Output'}
                </h2>
                {telemetry && (
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded-full tabular-nums">
                    <Clock className="h-3 w-3" />
                    {telemetry.executionTimeMs} ms
                  </span>
                )}
                {output && !error && (
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                    {output.length} chars
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {output && !error && !isDualInput && (
                  <button
                    type="button"
                    onClick={handleCopyToInput}
                    title="Send output back into input"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors duration-150 cursor-pointer"
                  >
                    <ArrowRightLeft className="h-3 w-3 text-[#FF8A00]" />
                    <span className="hidden sm:inline">Use as input</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!output}
                  title="Download output"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors duration-150 disabled:opacity-40 cursor-pointer"
                >
                  <Download className="h-3 w-3 text-[#FF8A00]" />
                  <span className="hidden sm:inline">Download</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!output}
                  className="rounded-lg bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-200 dark:text-slate-950 px-3 py-1 text-xs font-semibold transition-colors duration-150 disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-4">
              {isRunning && (
                <div className="flex items-center gap-2 text-xs text-[#FF8A00] font-medium">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#FF8A00] animate-pulse" />
                  Running...
                </div>
              )}

              {error && (
                <div className="flex items-start gap-3 rounded-xl border border-rose-500/25 bg-rose-50 dark:bg-rose-950/20 p-3.5 text-xs text-rose-700 dark:text-rose-300">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
                  <div>
                    <p className="font-semibold">Check your input</p>
                    <p className="mt-0.5">{error.message}</p>
                    {error.line && (
                      <p className="mt-1 font-mono text-[11px] text-rose-500 dark:text-rose-400">
                        Line {error.line}
                        {error.column ? `, Column ${error.column}` : ''}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {output && !error && meta && (
                <ToolPreviewPanel toolSlug={tool.slug} meta={meta} />
              )}

              <textarea
                readOnly
                value={output}
                placeholder="Result will appear here..."
                rows={18}
                spellCheck={false}
                className="w-full flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#05070c] p-4 font-mono text-[15px] sm:text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none leading-relaxed min-h-[240px] sm:min-h-[380px]"
              />
            </div>
          </div>
        </div>

        {/* Bottom Status Strip */}
        <div className="px-4 py-2.5 sm:px-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#090d16] flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>
            {tool.slug === 'meta-tag-analyzer'
              ? 'Supports direct HTML <head> markup or public URL inspection.'
              : 'Runs directly in your browser without saving input.'}
          </span>
          {telemetry && (
            <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 tabular-nums">
              Completed in {telemetry.executionTimeMs} ms
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
