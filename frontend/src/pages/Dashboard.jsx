import { CheckCircle2, Clock3, Inbox } from "lucide-react";
import { useEffect, useState } from "react";

import { api } from "../api/api.js";
import { ErrorMessage } from "../components/ErrorMessage.jsx";
import { LoadingState } from "../components/LoadingState.jsx";
import { MetricCard } from "../components/MetricCard.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadMetrics() {
      try {
        const data = await api.getDashboard();
        setMetrics(data.metrics);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadMetrics();
  }, []);

  if (isLoading) {
    return <LoadingState label="Carregando dashboard..." />;
  }

  return (
    <div className="grid gap-6">
      <div>
        <h2 className="text-2xl font-semibold text-ink dark:text-white">Dashboard</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Bem-vindo, {user?.name}.</p>
      </div>

      <ErrorMessage message={errorMessage} />

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard icon={Inbox} label="Total de chamados abertos" value={metrics?.openTicketsTotal ?? 0} />
        <MetricCard icon={Clock3} label="Meus chamados pendentes" value={metrics?.myPendingTicketsTotal ?? 0} tone="amber" />
        <MetricCard icon={CheckCircle2} label="Chamados solucionados no mes" value={metrics?.solvedThisMonthTotal ?? 0} tone="green" />
      </div>
    </div>
  );
}
