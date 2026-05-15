import { Link } from "react-router-dom";

import { Badge, categoryLabels } from "./Badge.jsx";

export function TicketTable({ tickets }) {
  if (!tickets.length) {
    return (
      <div className="rounded border border-line bg-white px-4 py-10 text-center text-sm text-slate-600 shadow-panel dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        Nenhum chamado encontrado.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded border border-line bg-white shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-line text-sm dark:divide-slate-800">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800/70 dark:text-slate-300">
            <tr>
              <th className="px-4 py-3">Titulo</th>
              <th className="px-4 py-3">Categoria</th>
              <th className="px-4 py-3">Prioridade</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Responsavel</th>
              <th className="px-4 py-3">Criado em</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line dark:divide-slate-800">
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/70">
                <td className="max-w-xs px-4 py-3">
                  <Link to={`/tickets/${ticket.id}`} className="font-semibold text-brand-700 hover:underline dark:text-brand-100">
                    {ticket.title}
                  </Link>
                  <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">{ticket.requester?.name}</p>
                </td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{categoryLabels[ticket.category]}</td>
                <td className="px-4 py-3"><Badge type="priority" value={ticket.priority} /></td>
                <td className="px-4 py-3"><Badge value={ticket.status} /></td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{ticket.technician?.name || "Sem tecnico"}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{new Date(ticket.createdAt).toLocaleDateString("pt-BR")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
