import { Globe2, Quote, TrendingUp } from 'lucide-react';

const stats = [
  { icon: TrendingUp, value: '+500', label: 'alunos já formados' },
  { icon: Globe2, value: '6 anos', label: 'de experiência no ensino' },
  { icon: Quote, value: '15 min', label: 'de prática diária recomendada' },
];

export default function About() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative order-2 lg:order-1">
          <img
            src="https://images.pexels.com/photos/5905754/pexels-photo-5905754.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Giovanna, professora de inglês"
            className="rounded-[2rem] w-full object-cover aspect-[4/5] shadow-xl"
          />
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700 mb-3">
            Quem ensina
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight mb-6">
            Prazer, eu sou a <span className="text-teal-600">Giovanna</span>
          </h2>
          <div className="space-y-4 text-slate-600 leading-relaxed">
            <p>
              Professora de inglês apaixonada por desbloquear o potencial de cada aluno.
              Depois de anos dando aula, percebi que o problema nunca foi inteligência —
              era o método.
            </p>
            <p>
              Foi por isso que desenvolvi minha abordagem em{' '}
              <strong className="text-slate-900">imersão contínua</strong>, combinada com a{' '}
              <strong className="text-slate-900">técnica de Shadowing</strong>: você para de
              decorar regras soltas e passa a viver o idioma, treinando a fala todos os dias
              como quem treina um esporte.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-10">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-2xl bg-slate-50 border border-slate-100 p-4 text-center transition-colors hover:border-teal-200 hover:bg-teal-50/50"
              >
                <Icon className="w-5 h-5 text-teal-600 mx-auto mb-2" />
                <p className="text-xl font-extrabold text-slate-900">{value}</p>
                <p className="text-xs text-slate-500 leading-snug mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
