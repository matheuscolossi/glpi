export function MetricCard({ icon: Icon, label, value, tone = "brand" }) {
  const toneStyles = {
    brand: "bg-brand-50 text-brand-700",
    amber: "bg-amber-50 text-signal-amber",
    green: "bg-green-50 text-signal-green"
  };

  return (
    <section className="rounded border border-line bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <strong className="mt-2 block text-3xl font-semibold text-ink dark:text-white">{value}</strong>
        </div>
        <span className={`inline-flex size-10 items-center justify-center rounded ${toneStyles[tone]}`}>
          <Icon size={20} aria-hidden="true" />
        </span>
      </div>
    </section>
  );
}
