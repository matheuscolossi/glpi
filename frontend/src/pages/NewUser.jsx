import { UserPlus } from "lucide-react";
import { useState } from "react";

import { api } from "../api/api.js";
import { Button } from "../components/Button.jsx";
import { ErrorMessage } from "../components/ErrorMessage.jsx";
import { FormField, inputClassName } from "../components/FormField.jsx";

const roleLabels = {
  REQUESTER: "Requerente",
  TECHNICIAN: "Tecnico",
  ADMIN: "Administrador"
};

export default function NewUser() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "REQUESTER"
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      await api.registerUser(form);
      setSuccessMessage("Usuario cadastrado com sucesso.");
      setForm({ name: "", email: "", password: "", role: "REQUESTER" });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid max-w-2xl gap-5">
      <div>
        <h2 className="text-2xl font-semibold text-ink dark:text-white">Novo usuario</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Cadastre acessos para requerentes, tecnicos e administradores.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 rounded border border-line bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900">
        <ErrorMessage message={errorMessage} />
        {successMessage && <div className="rounded border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-900/60 dark:bg-green-950/40 dark:text-green-200">{successMessage}</div>}

        <FormField label="Nome">
          <input className={inputClassName} value={form.name} onChange={(event) => updateField("name", event.target.value)} required />
        </FormField>

        <FormField label="Email">
          <input className={inputClassName} type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} required />
        </FormField>

        <FormField label="Senha">
          <input className={inputClassName} type="password" value={form.password} onChange={(event) => updateField("password", event.target.value)} required />
        </FormField>

        <FormField label="Perfil">
          <select className={inputClassName} value={form.role} onChange={(event) => updateField("role", event.target.value)}>
            {Object.entries(roleLabels).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </FormField>

        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting}>
            <UserPlus size={16} aria-hidden="true" />
            {isSubmitting ? "Cadastrando..." : "Cadastrar usuario"}
          </Button>
        </div>
      </form>
    </div>
  );
}
