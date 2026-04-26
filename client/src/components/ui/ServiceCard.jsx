export default function ServiceCard({ icon, title, description, features = [] }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-100">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-2xl transition group-hover:bg-sky-100">
        {icon}
      </div>
      <h3 className="font-display mb-2 text-[15px] font-bold text-slate-900">{title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-slate-500">{description}</p>
      {features.length > 0 && (
        <ul className="flex flex-col gap-1.5">
          {features.map((f, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-slate-400">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
              {f}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
