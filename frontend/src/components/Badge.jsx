const statusStyles = {
  NEW: "bg-blue-50 text-signal-blue ring-blue-200 dark:bg-blue-950/50 dark:text-blue-200 dark:ring-blue-800",
  IN_PROGRESS: "bg-amber-50 text-signal-amber ring-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:ring-amber-800",
  PENDING: "bg-orange-50 text-orange-700 ring-orange-200 dark:bg-orange-950/50 dark:text-orange-200 dark:ring-orange-800",
  SOLVED: "bg-green-50 text-signal-green ring-green-200 dark:bg-green-950/50 dark:text-green-200 dark:ring-green-800",
  CLOSED: "bg-slate-100 text-slate-700 ring-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700"
};

const priorityStyles = {
  LOW: "bg-slate-100 text-slate-700 ring-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700",
  MEDIUM: "bg-amber-50 text-signal-amber ring-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:ring-amber-800",
  HIGH: "bg-red-50 text-signal-red ring-red-200 dark:bg-red-950/50 dark:text-red-200 dark:ring-red-800"
};

export const statusLabels = {
  NEW: "Novo",
  IN_PROGRESS: "Em atendimento",
  PENDING: "Pendente",
  SOLVED: "Solucionado",
  CLOSED: "Fechado"
};

export const priorityLabels = {
  LOW: "Baixa",
  MEDIUM: "Media",
  HIGH: "Alta"
};

export const categoryLabels = {
  HARDWARE: "Hardware",
  SOFTWARE: "Software",
  QUESTION: "Duvida",
  NETWORK: "Rede",
  ACCESS: "Acesso",
  OTHER: "Outro"
};

export function Badge({ type = "status", value }) {
  const styles = type === "priority" ? priorityStyles : statusStyles;
  const labels = type === "priority" ? priorityLabels : statusLabels;

  return (
    <span className={`inline-flex items-center rounded px-2 py-1 text-xs font-medium ring-1 ${styles[value] || "bg-slate-100 text-slate-700 ring-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700"}`}>
      {labels[value] || value}
    </span>
  );
}
