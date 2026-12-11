import { Check, Crown } from 'lucide-react';

type Props = { onSelect: (plan: 'mensal' | 'trimestral' | 'anual') => void };

const plans = [
  {
    id: 'mensal' as const,
    name: 'Mensal',
    tagline: 'Flexibilidade total',
    price: 300,
    period: '/mês',
    note: 'Sem fidelidade — cancele quando quiser',
    discount: null as string | null,
    highlight: false,
  },
  {
    id: 'trimestral' as const,
    name: 'Trimestral',
    tagline: 'Compromisso com resultado',
    price: 270,
    period: '/mês',
    note: 'Cobrança de R$ 810 a cada 3 meses',
    discount: '-10%',
    highlight: false,
  },
  {
    id: 'anual' as const,
    name: 'Anual',
    tagline: 'Melhor custo-benefício',
    price: 225,
    period: '/mês',
    note: 'Cobrança de R$ 2.700 por ano',
    discount: '-25%',
    highlight: true,
  },
];

const features = [
  'Aulas ao vivo em turmas reduzidas',
  'Trilha de Shadowing com áudios guiados',
  'Exercícios de imersão diária no app',
  'Correção de pronúncia pela Giovanna',
  'Comunidade exclusiva de alunos',
  'Certificado a cada nível concluído',
];

export default function Pricing({ onSelect }: Props) {
  return (
    <section id="planos" className="py-24 bg-slate-50 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700 mb-3">Planos</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Escolha o plano da sua jornada
          </h2>
          <p className="mt-4 text-slate-600">
            Todos os planos incluem o método completo: imersão contínua + Shadowing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                plan.highlight
                  ? 'bg-slate-950 text-white shadow-2xl shadow-slate-950/25 ring-1 ring-slate-900'
                  : 'bg-white border border-slate-200 shadow-sm hover:shadow-xl'
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold px-4 py-1.5 whitespace-nowrap">
                  <Crown className="w-3.5 h-3.5" />
                  MAIS ESCOLHIDO
                </span>
              )}

              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-xl font-bold ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>
                  {plan.name}
                </h3>
                {plan.discount && (
                  <span className="rounded-full bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1">
                    {plan.discount}
                  </span>
                )}
              </div>
              <p className={`text-sm mb-6 ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>
                {plan.tagline}
              </p>

              <div className="flex items-baseline gap-1 mb-1">
                <span
                  className={`text-sm font-medium ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}
                >
                  R$
                </span>
                <span
                  className={`text-5xl font-extrabold tracking-tight ${
                    plan.highlight ? 'text-amber-300' : 'text-slate-900'
                  }`}
                >
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>
                  {plan.period}
                </span>
              </div>
              <p className={`text-xs mb-8 ${plan.highlight ? 'text-slate-500' : 'text-slate-400'}`}>
                {plan.note}
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        plan.highlight ? 'text-teal-400' : 'text-teal-600'
                      }`}
                    />
                    <span className={plan.highlight ? 'text-slate-300' : 'text-slate-600'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onSelect(plan.id)}
                className={`w-full rounded-full py-3.5 font-bold text-sm transition-all hover:-translate-y-0.5 hover:shadow-lg ${
                  plan.highlight
                    ? 'bg-amber-400 text-slate-950 hover:bg-amber-300 hover:shadow-amber-400/30'
                    : 'bg-teal-600 text-white hover:bg-teal-500 hover:shadow-teal-600/30'
                }`}
              >
                Quero o plano {plan.name}
              </button>
            </article>
          ))}
        </div>

        <p className="text-center text-sm text-slate-500 mt-10">
          Preço de referência: R$ 300/mês. Descontos já aplicados nos planos trimestral (10%) e anual (25%).
        </p>
      </div>
    </section>
  );
}
