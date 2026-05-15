import { MessageSquarePlus, Save, UserCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { api } from "../api/api.js";
import { Badge, categoryLabels, priorityLabels, statusLabels } from "../components/Badge.jsx";
import { Button } from "../components/Button.jsx";
import { ErrorMessage } from "../components/ErrorMessage.jsx";
import { FormField, inputClassName } from "../components/FormField.jsx";
import { LoadingState } from "../components/LoadingState.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";

function canManageTicket(user) {
  return ["TECHNICIAN", "ADMIN"].includes(user?.role);
}

export default function TicketDetails() {
  const { ticketId } = useParams();
  const { user } = useAuth();
  const [ticket, setTicket] = useState(null);
  const [technicians, setTechnicians] = useState([]);
  const [status, setStatus] = useState("");
  const [technicianId, setTechnicianId] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  async function loadTicket() {
    const data = await api.getTicket(ticketId);
    setTicket(data.ticket);
    setStatus(data.ticket.status);
    setTechnicianId(data.ticket.technicianId || "");
  }

  useEffect(() => {
    async function loadPageData() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        await loadTicket();

        if (canManageTicket(user)) {
          const techniciansData = await api.listTechnicians();
          setTechnicians(techniciansData.technicians);
        }
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadPageData();
  }, [ticketId, user]);

  async function handleStatusUpdate() {
    setErrorMessage("");
    setIsSaving(true);

    try {
      const data = await api.updateTicket(ticketId, { status });
      setTicket(data.ticket);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleAssignTicket() {
    if (!technicianId) {
      setErrorMessage("Selecione um tecnico.");
      return;
    }

    setErrorMessage("");
    setIsSaving(true);

    try {
      const data = await api.assignTicket(ticketId, technicianId);
      setTicket(data.ticket);
      setStatus(data.ticket.status);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleAddFollowUp(event) {
    event.preventDefault();

    if (!message.trim()) {
      return;
    }

    setErrorMessage("");
    setIsSaving(true);

    try {
      await api.addFollowUp(ticketId, message.trim());
      setMessage("");
      await loadTicket();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return <LoadingState label="Carregando chamado..." />;
  }

  if (!ticket) {
    return <ErrorMessage message={errorMessage || "Chamado nao encontrado."} />;
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-ink dark:text-white">{ticket.title}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Aberto por {ticket.requester?.name} em {new Date(ticket.createdAt).toLocaleString("pt-BR")}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge value={ticket.status} />
          <Badge type="priority" value={ticket.priority} />
        </div>
      </div>

      <ErrorMessage message={errorMessage} />

      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <section className="grid gap-5">
          <article className="rounded border border-line bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900">
            <dl className="grid gap-4 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Categoria</dt>
                <dd className="mt-1 text-sm text-ink dark:text-slate-100">{categoryLabels[ticket.category]}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Tecnico</dt>
                <dd className="mt-1 text-sm text-ink dark:text-slate-100">{ticket.technician?.name || "Sem tecnico"}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Atualizado</dt>
                <dd className="mt-1 text-sm text-ink dark:text-slate-100">{new Date(ticket.updatedAt).toLocaleString("pt-BR")}</dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-line pt-5 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-ink dark:text-white">Descricao</h3>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700 dark:text-slate-300">{ticket.description}</p>
            </div>
          </article>

          <section className="rounded border border-line bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-semibold text-ink dark:text-white">Acompanhamentos</h3>
            <div className="mt-4 grid gap-3">
              {ticket.followUps.length ? (
                ticket.followUps.map((followUp) => (
                  <article key={followUp.id} className="rounded border border-line bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong className="text-sm text-ink dark:text-white">{followUp.author?.name}</strong>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{new Date(followUp.createdAt).toLocaleString("pt-BR")}</span>
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700 dark:text-slate-300">{followUp.message}</p>
                  </article>
                ))
              ) : (
                <p className="rounded border border-dashed border-line px-4 py-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  Nenhum acompanhamento registrado.
                </p>
              )}
            </div>

            <form onSubmit={handleAddFollowUp} className="mt-4 grid gap-3">
              <textarea
                className={`${inputClassName} min-h-28 py-3`}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Adicione uma atualizacao..."
              />
              <div className="flex justify-end">
                <Button type="submit" disabled={isSaving}>
                  <MessageSquarePlus size={16} aria-hidden="true" />
                  Enviar acompanhamento
                </Button>
              </div>
            </form>
          </section>
        </section>

        {canManageTicket(user) && (
          <aside className="grid content-start gap-5">
            <section className="rounded border border-line bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-base font-semibold text-ink dark:text-white">Status</h3>
              <div className="mt-4 grid gap-3">
                <FormField label="Alterar status">
                  <select className={inputClassName} value={status} onChange={(event) => setStatus(event.target.value)}>
                    {Object.entries(statusLabels).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </FormField>
                <Button type="button" onClick={handleStatusUpdate} disabled={isSaving}>
                  <Save size={16} aria-hidden="true" />
                  Salvar status
                </Button>
              </div>
            </section>

            <section className="rounded border border-line bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-base font-semibold text-ink dark:text-white">Responsavel</h3>
              <div className="mt-4 grid gap-3">
                <FormField label="Tecnico">
                  <select className={inputClassName} value={technicianId} onChange={(event) => setTechnicianId(event.target.value)}>
                    <option value="">Selecione</option>
                    {technicians.map((technician) => (
                      <option key={technician.id} value={technician.id}>
                        {technician.name}
                      </option>
                    ))}
                  </select>
                </FormField>
                <Button type="button" onClick={handleAssignTicket} disabled={isSaving}>
                  <UserCheck size={16} aria-hidden="true" />
                  Atribuir chamado
                </Button>
              </div>
            </section>
          </aside>
        )}
      </div>
    </div>
  );
}
