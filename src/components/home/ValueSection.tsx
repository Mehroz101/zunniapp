const PILLARS = [
  {
    title: 'Runs in your browser',
    description:
      'Format code, decode strings, and run calculations on your device without installing heavy desktop apps.',
  },
  {
    title: 'Private by default',
    description:
      'Client-side utilities process your text, tokens, and numbers locally inside your browser tab.',
  },
  {
    title: 'Predictable output',
    description:
      'Structured parsers and clear formulas keep results consistent across repeated runs.',
  },
  {
    title: 'No account needed',
    description:
      'Open any converter or calculator right away without creating an account or managing API keys.',
  },
];

export function ValueSection() {
  return (
    <section
      className="bg-white dark:bg-[#05070c] border-t border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-8 lg:px-12 py-16 sm:py-24 transition-colors duration-200"
      id="values"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-slate-50">
            Built for speed, clarity, and privacy
          </h2>
          <p className="mt-2.5 text-slate-600 dark:text-slate-300 font-normal leading-relaxed text-[15px] sm:text-base">
            Simple tools designed to get one job done without distractions.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 p-6"
            >
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
