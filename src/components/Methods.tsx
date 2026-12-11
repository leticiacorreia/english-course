import { Waves, MessageCircle, Flame, Ear, Mic } from 'lucide-react';

const immersionBenefits = [
  { icon: Ear, title: 'Ouvido treinado', text: 'Inglês no seu dia a dia até seu cérebro pensar no idioma.' },
  { icon: MessageCircle, title: 'Fala sem traduzir', text: 'Vocabulário vivo em contexto, não listas decoradas.' },
  { icon: Flame, title: 'Hábito leve', text: 'Exposições curtas e diárias em vez de sessões cansativas.' },
];

const shadowingSteps = [
  'Ouça o áudio com atenção total, entendendo a mensagem.',
  'Repita junto com o áudio — mesma velocidade, mesmo ritmo.',
  'Imite a entonação, a música e a conexão das palavras.',
  'Repita até soar natural — e ganhe autonomia para falar.',
];

export default function Methods() {
  return (
    <section id="metodo" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700 mb-3">O método</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Dois pilares que fazem você <span className="text-teal-600">pensar em inglês</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <article className="group relative rounded-3xl bg-gradient-to-b from-teal-50 to-white border border-teal-100 p-8 md:p-10 transition-shadow hover:shadow-xl hover:shadow-teal-100">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-lg shadow-teal-600/25">
                <Waves className="w-7 h-7" />
              </span>
              <h3 className="text-2xl font-bold text-slate-900">Imersão Contínua</h3>
            </div>
            <p className="text-slate-600 leading-relaxed mb-8">
              Você não "estuda inglês" uma hora por semana — você vive o idioma. Conteúdos
              do seu interesse, micro-exposições diárias e acompanhamento constante fazem o
              inglês virar parte da sua rotina, do jeito natural como você aprendeu português.
            </p>
            <ul className="space-y-4">
              {immersionBenefits.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="shrink-0 w-10 h-10 rounded-xl bg-white border border-teal-100 text-teal-700 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="text-sm text-slate-500 leading-relaxed">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="group relative rounded-3xl bg-slate-950 text-white p-8 md:p-10 overflow-hidden transition-shadow hover:shadow-2xl">
            <div
              className="absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-20 blur-3xl"
              style={{ background: 'radial-gradient(circle, #14b8a6 0%, transparent 65%)' }}
            />
            <div className="relative">
              <div className="flex items-center gap-4 mb-6">
                <span className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-400/25">
                  <Mic className="w-7 h-7" />
                </span>
                <h3 className="text-2xl font-bold">Técnica de Shadowing</h3>
              </div>
              <p className="text-slate-300 leading-relaxed mb-8">
                A técnica usada por intérpretes profissionais: você "faz sombra" no áudio
                nativo, repetindo em tempo real. É o treino mais rápido que existe para
                pronúncia, ritmo e desinibir a fala.
              </p>
              <ol className="space-y-5">
                {shadowingSteps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="shrink-0 w-8 h-8 rounded-full bg-white/10 border border-white/15 text-amber-300 text-sm font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <p className="text-slate-300 leading-relaxed pt-1">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
