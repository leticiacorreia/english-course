import { useState } from 'react';
import { X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Plan = 'mensal' | 'trimestral' | 'anual';

type Props = {
  open: boolean;
  plan: Plan | null;
  onClose: () => void;
};

const plans: { id: Plan; label: string }[] = [
  { id: 'mensal', label: 'Mensal · R$ 300/mês' },
  { id: 'trimestral', label: 'Trimestral · R$ 270/mês' },
  { id: 'anual', label: 'Anual · R$ 225/mês' },
];

const levels = ['Iniciante', 'Básico', 'Intermediário', 'Avançado'];

export default function LeadModal({ open, plan, onClose }: Props) {
  const [selectedPlan, setSelectedPlan] = useState<Plan>(plan ?? 'mensal');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [level, setLevel] = useState('');
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('saving');
    setErrorMessage('');

    const { error } = await supabase.from('leads').insert({
      name: name.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      plan: selectedPlan,
      level: level || null,
    });

    if (error) {
      setErrorMessage('Não foi possível enviar seu cadastro. Tente novamente em instantes.');
      setStatus('error');
      return;
    }
    setStatus('success');
  };

  const inputClass =
    'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition';

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-4 right-4 w-9 h-9 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition"
        >
          <X className="w-5 h-5" />
        </button>

        {status === 'success' ? (
          <div className="text-center py-8">
            <span className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </span>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Cadastro recebido!</h3>
            <p className="text-slate-600 leading-relaxed">
              Parabéns por dar esse passo, {name.split(' ')[0] || 'tudo bem'}! A equipe da
              Giovanna vai entrar em contato pelo WhatsApp para agendar sua aula inicial.
            </p>
            <button
              onClick={onClose}
              className="mt-7 rounded-full bg-teal-600 hover:bg-teal-500 text-white font-semibold px-8 py-3 transition"
            >
              Fechar
            </button>
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-bold text-slate-900 mb-1">Garanta sua vaga</h3>
            <p className="text-sm text-slate-500 mb-7">
              Preencha seus dados e a equipe da Giovanna entrará em contato.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="lead-name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Nome completo
                </label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="lead-email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  E-mail
                </label>
                <input
                  id="lead-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@email.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="lead-whatsapp" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  WhatsApp com DDD
                </label>
                <input
                  id="lead-whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="(11) 99999-0000"
                  className={inputClass}
                />
              </div>

              <div>
                <span className="block text-sm font-semibold text-slate-700 mb-1.5">Plano</span>
                <div className="grid grid-cols-1 gap-2">
                  {plans.map((p) => (
                    <label
                      key={p.id}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer text-sm transition ${
                        selectedPlan === p.id
                          ? 'border-teal-600 bg-teal-50 text-teal-900 font-semibold ring-1 ring-teal-600'
                          : 'border-slate-300 hover:border-slate-400 text-slate-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="plan"
                        value={p.id}
                        checked={selectedPlan === p.id}
                        onChange={() => setSelectedPlan(p.id)}
                        className="accent-teal-600"
                      />
                      {p.label}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="lead-level" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Seu nível hoje <span className="font-normal text-slate-400">(opcional)</span>
                </label>
                <select
                  id="lead-level"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className={`${inputClass} ${level ? '' : 'text-slate-400'}`}
                >
                  <option value="">Selecione...</option>
                  {levels.map((l) => (
                    <option key={l} value={l} className="text-slate-900">
                      {l}
                    </option>
                  ))}
                </select>
              </div>

              {status === 'error' && (
                <p className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'saving'}
                className="w-full rounded-full bg-teal-600 hover:bg-teal-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 transition flex items-center justify-center gap-2"
              >
                {status === 'saving' && <Loader2 className="w-4 h-4 animate-spin" />}
                {status === 'saving' ? 'Enviando...' : 'Quero minha vaga'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
