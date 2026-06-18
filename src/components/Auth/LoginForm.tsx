import React, { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { authUtils } from "../../utils/auth";
import { User } from "../../types";

type LoginFormProps = {
  onLogin: (user: User) => void;
  onSwitchToRegister: () => void;
  title?: string;
  submitLabel?: string;
  disabled?: boolean;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm({
  onLogin,
  onSwitchToRegister,
  title = "Entrar",
  submitLabel = "Entrar",
  disabled = false,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled || loading) return;

    // Validações simples
    if (!email || !password) {
      setError("Preencha email e senha.");
      return;
    }
    if (!emailRegex.test(email)) {
      setError("Informe um email válido.");
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const user = await authUtils.login(email, password);
      if (!user) {
        setError("Credenciais inválidas. Verifique seu email e senha.");
        return;
      }
      onLogin(user);
    } catch (err: any) {
      const message = err?.message || "Não foi possível entrar. Tente novamente.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full border-white/15 bg-slate-950/75 text-white shadow-[0_25px_80px_rgba(15,23,42,0.45)] backdrop-blur-xl">
      <CardHeader className="space-y-4 pb-5">
        <div className="inline-flex w-fit items-center gap-2 rounded-none border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-300">
          Acesso ao sistema
        </div>
        <div>
          <CardTitle className="text-3xl font-black tracking-tight text-white">{title}</CardTitle>
          <CardDescription className="mt-2 max-w-sm text-sm leading-6 text-slate-300">
            Entre para continuar na plataforma DENYCODY e acessar cursos, editor online, desafios e seu progresso.
          </CardDescription>
        </div>
        <div className="grid grid-cols-2 gap-3 text-left text-xs text-slate-300">
          <div className="rounded-none border border-white/10 bg-white/5 px-3 py-3">
            <p className="font-semibold text-white">Acesso rapido</p>
            <p className="mt-1 text-slate-400">Entre e retome seus cursos e atividades com facilidade.</p>
          </div>
          <div className="rounded-none border border-white/10 bg-white/5 px-3 py-3">
            <p className="font-semibold text-white">Painel completo</p>
            <p className="mt-1 text-slate-400">Acompanhe progresso, desafios e recursos da plataforma.</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        {error ? (
          <div
            role="alert"
            aria-live="assertive"
            className="rounded-none border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
          >
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <label className="block space-y-2 text-left">
            <span className="text-sm font-semibold text-slate-200">Email</span>
            <Input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={disabled || loading}
              className="h-12 rounded-none border-white/10 bg-white/5 px-4 text-white placeholder:text-slate-400 focus-visible:ring-emerald-400"
            />
          </label>

          <label className="block space-y-2 text-left">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-200">Senha</span>
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Esconder senha" : "Mostrar senha"}
                disabled={disabled || loading}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 transition hover:text-emerald-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {showPassword ? "Ocultar" : "Mostrar"}
              </button>
            </div>
            <Input
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="current-password"
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={disabled || loading}
              className="h-12 rounded-none border-white/10 bg-white/5 px-4 text-white placeholder:text-slate-400 focus-visible:ring-emerald-400"
            />
          </label>

          <Button
            type="submit"
            disabled={disabled || loading}
            className="h-12 w-full rounded-none bg-emerald-500 text-base font-bold text-white shadow-[0_18px_40px_rgba(16,185,129,0.28)] hover:bg-emerald-400"
          >
            {loading ? "Entrando..." : submitLabel}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={onSwitchToRegister}
            disabled={disabled || loading}
            className="h-12 w-full rounded-none border-white/15 bg-white/5 font-semibold text-white hover:bg-white/10 hover:text-white"
          >
            Criar uma conta
          </Button>
        </form>

        <div className="rounded-none border border-cyan-400/15 bg-cyan-400/10 px-4 py-3 text-left text-sm text-cyan-100">
          Use seu email cadastrado para acessar cursos, trilhas, desafios e funcionalidades da plataforma.
        </div>
      </CardContent>
    </Card>
  );
}
