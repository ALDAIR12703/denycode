
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { authUtils } from '../../utils/auth';
import { User } from '../../types';
import { toast } from 'sonner';

interface RegisterFormProps {
  onRegister: (user: User) => void;
  onSwitchToLogin: () => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onRegister, onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const passwordHasMinLength = password.length >= 6;
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Preencha todos os campos para criar sua conta');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('As senhas não coincidem');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      setLoading(false);
      return;
    }

    try {
      const user = await authUtils.register(name, email, password);
      onRegister(user);
    } catch (err: any) {
      const message = err?.message || 'Erro ao criar conta';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mx-auto w-full border-white/15 bg-slate-950/75 text-white shadow-[0_25px_80px_rgba(15,23,42,0.45)] backdrop-blur-xl">
      <CardHeader className="space-y-4 pb-5">
        <div className="inline-flex w-fit items-center gap-2 rounded-none border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-300">
          Novo cadastro
        </div>
        <div>
          <CardTitle className="text-3xl font-black tracking-tight text-white">
            Criar Conta
          </CardTitle>
          <CardDescription className="mt-2 max-w-sm text-sm leading-6 text-slate-300">
            Cadastre-se na plataforma DENYCODY para acessar cursos, editor online, desafios e acompanhar sua evolucao.
          </CardDescription>
        </div>
        <div className="grid grid-cols-2 gap-3 text-left text-xs text-slate-300">
          <div className="rounded-none border border-white/10 bg-white/5 px-3 py-3">
            <p className="font-semibold text-white">Perfil organizado</p>
            <p className="mt-1 text-slate-400">Centralize cursos, progresso e atividades em um so lugar.</p>
          </div>
          <div className="rounded-none border border-white/10 bg-white/5 px-3 py-3">
            <p className="font-semibold text-white">Inicio rapido</p>
            <p className="mt-1 text-slate-400">Crie sua conta e comece a aprender diretamente no navegador.</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2 text-left">
            <label className="text-sm font-semibold text-slate-200">Nome completo</label>
            <Input
              type="text"
              placeholder="Nome completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-12 w-full rounded-none border-white/10 bg-white/5 px-4 text-white placeholder:text-slate-400 focus-visible:ring-cyan-400"
            />
          </div>
          <div className="space-y-2 text-left">
            <label className="text-sm font-semibold text-slate-200">Email</label>
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 w-full rounded-none border-white/10 bg-white/5 px-4 text-white placeholder:text-slate-400 focus-visible:ring-cyan-400"
            />
          </div>
          <div className="space-y-2 text-left">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-200">Senha</label>
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300 transition hover:text-cyan-200"
              >
                {showPassword ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Senha (mín. 6 caracteres)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="h-12 w-full rounded-none border-white/10 bg-white/5 px-4 text-white placeholder:text-slate-400 focus-visible:ring-cyan-400"
            />
          </div>
          <div className="space-y-2 text-left">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-200">Confirmar senha</label>
              <button
                type="button"
                onClick={() => setShowConfirmPassword((value) => !value)}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300 transition hover:text-cyan-200"
              >
                {showConfirmPassword ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
            <Input
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirmar senha"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="h-12 w-full rounded-none border-white/10 bg-white/5 px-4 text-white placeholder:text-slate-400 focus-visible:ring-cyan-400"
            />
          </div>

          <div className="grid grid-cols-1 gap-2 text-left text-xs sm:grid-cols-2">
            <div className={`rounded-none border px-3 py-2 ${passwordHasMinLength ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200' : 'border-white/10 bg-white/5 text-slate-400'}`}>
              Senha com pelo menos 6 caracteres
            </div>
            <div className={`rounded-none border px-3 py-2 ${passwordsMatch ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200' : 'border-white/10 bg-white/5 text-slate-400'}`}>
              Confirmacao de senha correspondente
            </div>
          </div>
          
          {error && (
            <div className="rounded-none border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</div>
          )}
          
          <Button 
            type="submit" 
            className="h-12 w-full rounded-none bg-cyan-500 text-base font-bold text-slate-950 shadow-[0_18px_40px_rgba(34,211,238,0.28)] hover:bg-cyan-400"
            disabled={loading}
          >
            {loading ? 'Criando conta...' : 'Criar Conta'}
          </Button>
        </form>
        
        <div className="rounded-none border border-white/10 bg-white/5 px-4 py-4 text-center">
          <p className="text-sm text-slate-300">
            Já tem uma conta?{' '}
            <button
              onClick={onSwitchToLogin}
              className="font-semibold text-cyan-300 transition hover:text-cyan-200"
            >
              Fazer login
            </button>
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default RegisterForm;
