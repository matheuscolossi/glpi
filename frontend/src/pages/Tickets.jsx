import { PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { api } from "../api/api.js";
import { statusLabels, priorityLabels } from "../components/Badge.jsx";
import { ErrorMessage } from "../components/ErrorMessage.jsx";
import { inputClassName } from "../components/FormField.jsx";
import { LoadingState } from "../components/LoadingState.jsx";
import { TicketTable } from "../components/TicketTable.jsx";

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [filters, setFilters] = useState({ status: "", priority: "" });
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadTickets() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const data = await api.listTickets(filters);
        setTickets(data.tickets);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadTickets();
  }, [filters]);

  return (
    <div className="grid gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-ink dark:text-white">Chamados</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Acompanhe e filtre os tickets do seu perfil.</p>
        </div>
        <Link to="/tickets/new" className="inline-flex min-h-10 items-center justify-center gap-2 rounded bg-brand-600 px-4 text-sm font-semibold text-white transition hover:bg-brand-700 sm:w-auto">
            <PlusCircle size={16} aria-hidden="true" />
            Abrir chamado
        </Link>
      </div>

      <section className="grid gap-3 rounded border border-line bg-white p-4 shadow-panel dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 lg:max-w-2xl">
        <select
          className={inputClassName}
          value={filters.status}
          onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}
        >
          <option value="">Todos os status</option>
          {Object.entries(statusLabels).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>

        <select
          className={inputClassName}
          value={filters.priority}
          onChange={(event) => setFilters((current) => ({ ...current, priority: event.target.value }))}
        >
          <option value="">Todas as prioridades</option>
          {Object.entries(priorityLabels).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </section>

      <ErrorMessage message={errorMessage} />
      {isLoading ? <LoadingState label="Carregando chamados..." /> : <TicketTable tickets={tickets} />}
    </div>
  );
}
