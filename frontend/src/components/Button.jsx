export function Button({ children, className = "", variant = "primary", ...props }) {
  const variants = {
    primary: "bg-brand-600 text-white hover:bg-brand-700",
    secondary: "border border-line bg-white text-ink hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800",
    danger: "bg-signal-red text-white hover:bg-red-700"
  };

  return (
    <button
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded px-4 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
