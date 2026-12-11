import { useState } from 'react';
import { ChevronDown, Instagram, Mail } from 'lucide-react';

const faqs = [
  {
    q: 'Preciso saber inglês para começar?',
    a: 'Não! O método de imersão contínua funciona desde o zero absoluto. Você começa com conteúdos simples e vai ganhando vocabulário e confiança de forma progressiva.',
  },
  {
    q: 'O que exatamente é a técnica de Shadowing?',
    a: 'É uma técnica de repetição simultânea: você ouve um áudio nativo e fala junto, imitando ritmo, entonação e pronúncia em tempo real. É o treino que intérpretes profissionais usam para falar com naturalidade.',
  },
  {
    q: 'Quanto tempo por dia preciso dedicar?',
    a: 'Com imersão contínua, pouco e sempre vence muito e às vezes. Cerca de 15 a 30 minutos por dia de exposição e prática de Shadowing já geram evolução consistente.',
  },
  {
    q: 'As aulas são ao vivo ou gravadas?',
    a: 'As aulas são ao vivo, em turmas reduzidas, para garantir espaço para você falar. As trilhas de Shadowing e os materiais de imersão ficam gravados para você praticar todos os dias.',
  },
  {
    q: 'Posso trocar ou cancelar meu plano?',
    a: 'Sim. O plano mensal não tem fidelidade e pode ser cancelado quando quiser. Nos planos trimestral e anual, você pode migrar de turma ou nivel quando precisar.',
  },
];

export default function FaqFooter({ onCtaClick }: { onCtaClick: () => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section id="duvidas" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-bold uppercase tracking-widest text-teal-700 mb-3">Dúvidas</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              Perguntas frequentes
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 overflow-hidden transition-colors hover:border-slate-300"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-slate-900">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-teal-600 transition-transform duration-300 ${
                      openIndex === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    openIndex === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-600 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[50rem] h-[50rem] rounded-full opacity-15 blur-3xl"
          style={{ background: 'radial-gradient(circle, #14b8a6 0%, transparent 65%)' }}
        />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Sua jornada em inglês começa hoje
          </h2>
          <p className="mt-5 text-lg text-slate-300 max-w-xl mx-auto">
            Entre para a próxima turma e descubra como é rápido aprender quando você vive o idioma.
          </p>
          <button
            onClick={onCtaClick}
            className="mt-9 inline-block rounded-full bg-teal-500 hover:bg-teal-400 text-slate-950 text-base font-bold px-10 py-4 transition-all hover:shadow-xl hover:shadow-teal-500/30 hover:-translate-y-0.5"
          >
            Quero me inscrever
          </button>
        </div>
      </section>

      <footer className="bg-slate-950 text-slate-400 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </span>
            <span className="font-bold text-white">Giovanna Teacher</span>
          </div>
          <p className="text-sm text-center">
            © {new Date().getFullYear()} Giovanna Teacher · Inglês por imersão contínua e Shadowing
          </p>
          <a
            href="#"
            className="flex items-center gap-2 text-sm hover:text-white transition-colors"
            onClick={(e) => e.preventDefault()}
          >
            <Instagram className="w-4 h-4" />
            @giovannateacher
          </a>
        </div>
      </footer>
    </>
  );
}
