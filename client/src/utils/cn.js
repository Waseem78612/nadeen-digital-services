/** Joins truthy class strings */
export const cn = (...classes) => classes.filter(Boolean).join(' ');

/** Shared dark-mode-only Tailwind tokens */
export const tw = {
  card:       'rounded-2xl border border-slate-800 bg-slate-900',
  input:      'w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20',
  label:      'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400',
  btnPrimary: 'inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed',
  btnOutline: 'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-sky-500 hover:text-sky-400',
  btnGhost:   'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-400 transition hover:bg-slate-800 hover:text-white',
  btnDanger:  'inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10',
  errorBox:   'rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400',
  h1:         'font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl',
  h2:         'font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl',
  h3:         'font-display text-xl font-bold text-white',
  sectionTag: 'text-xs font-bold uppercase tracking-widest text-sky-500',
  badge:      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
};
