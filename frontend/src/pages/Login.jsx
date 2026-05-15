import { LockKeyhole } from "lucide-react";
import { useState } from "react";
import { Navigate } from "react-router-dom";

import { Button } from "../components/Button.jsx";
import { ErrorMessage } from "../components/ErrorMessage.jsx";
import { FormField, inputClassName } from "../components/FormField.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = useState("admin@cham.local");
  const [password, setPassword] = useState("admin123");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await login({ email, password });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10 dark:bg-slate-950">
      <section className="w-full max-w-md rounded border border-line bg-white p-6 shadow-panel dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded bg-brand-600 text-white">
            <LockKeyhole size={22} aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-semibold text-ink dark:text-white">Cham</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Acesse sua central de chamados</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <ErrorMessage message={errorMessage} />

          <FormField label="Email">
            <input className={inputClassName} type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </FormField>

          <FormField label="Senha">
            <input className={inputClassName} type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          </FormField>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Entrando..." : "Entrar"}
          </Button>
        </form>
      </section>
    </main>
  );
}
