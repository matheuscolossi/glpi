import { Save } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { api } from "../api/api.js";
import { categoryLabels, priorityLabels } from "../components/Badge.jsx";
import { Button } from "../components/Button.jsx";
import { ErrorMessage } from "../components/ErrorMessage.jsx";
import { FormField, inputClassName } from "../components/FormField.jsx";

export default function NewTicket() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "HARDWARE",
    priority: "MEDIUM"
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const data = await api.createTicket(form);
      navigate(`/tickets/${data.ticket.id}`);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid max-w-3xl gap-5">
      <div>
        <h2 className="text-2xl font-semibold text-ink dark:text-white">Novo chamado</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Registre a solicitacao para atendimento da equipe de TI.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 rounded border border-line bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900">
        <ErrorMessage message={errorMessage} />

        <FormField label="Titulo">
          <input className={inputClassName} value={form.title} onChange={(event) => updateField("title", event.target.value)} required />
        </FormField>

        <FormField label="Descricao">
          <textarea
            className={`${inputClassName} min-h-36 py-3`}
            value={form.description}
            onChange={(event) => updateField("description", event.target.value)}
            required
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Categoria">
            <select className={inputClassName} value={form.category} onChange={(event) => updateField("category", event.target.value)}>
              {Object.entries(categoryLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </FormField>

          <FormField label="Prioridade">
            <select className={inputClassName} value={form.priority} onChange={(event) => updateField("priority", event.target.value)}>
              {Object.entries(priorityLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting}>
            <Save size={16} aria-hidden="true" />
            {isSubmitting ? "Salvando..." : "Salvar chamado"}
          </Button>
        </div>
      </form>
    </div>
  );
}
