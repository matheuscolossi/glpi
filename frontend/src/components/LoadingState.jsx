export function LoadingState({ label = "Carregando..." }) {
  return (
    <div className="flex min-h-40 items-center justify-center rounded border border-line bg-white text-sm text-slate-600 shadow-panel dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
      {label}
    </div>
  );
}
