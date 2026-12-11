import { useEffect, useState } from 'react';
import { ArrowRight, GraduationCap, Headphones, Play, Sparkles } from 'lucide-react';

type Props = { onCtaClick: () => void };

export default function Hero({ onCtaClick }: Props) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="relative overflow-hidden">
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                scrolled ? 'bg-teal-600 text-white' : 'bg-white/15 text-white backdrop-blur'
              }`}
            >
              <GraduationCap className="w-5 h-5" />
            </span>
            <span
              className={`font-bold tracking-tight transition-colors ${
                scrolled ? 'text-slate-900' : 'text-white'
              }`}
            >
              Giovanna Teacher
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a
              href="#metodo"
              className={`transition-colors ${scrolled ? 'text-slate-600 hover:text-teal-700' : 'text-white/80 hover:text-white'}`}
            >
              Método
            </a>
            <a
              href="#planos"
              className={`transition-colors ${scrolled ? 'text-slate-600 hover:text-teal-700' : 'text-white/80 hover:text-white'}`}
            >
              Planos
            </a>
            <a
              href="#duvidas"
              className={`transition-colors ${scrolled ? 'text-slate-600 hover:text-teal-700' : 'text-white/80 hover:text-white'}`}
            >
              Dúvidas
            </a>
          </div>
          <button
            onClick={onCtaClick}
            className="rounded-full bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold px-5 py-2.5 transition-all hover:shadow-lg hover:shadow-teal-600/25 hover:-translate-y-0.5"
          >
            Começar agora
          </button>
        </div>
      </nav>

      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900" />
      <div
        className="absolute -top-40 -right-40 w-[42rem] h-[42rem] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #14b8a6 0%, transparent 65%)' }}
      />
      <div
        className="absolute -bottom-52 -left-40 w-[38rem] h-[38rem] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 65%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-20 md:pt-40 md:pb-28 grid lg:grid-cols-2 gap-14 items-center">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 text-teal-200 text-xs font-semibold px-4 py-1.5 backdrop-blur mb-7">
            <Sparkles className="w-3.5 h-3.5" />
            Turmas abertas · Vagas limitadas
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            Fale inglês de verdade, com confiança.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Aprenda inglês com <strong className="text-white">imersão contínua</strong> e a técnica
            de <strong className="text-white">Shadowing</strong> — o mesmo caminho de quem aprende
            por dentro, todos os dias.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={onCtaClick}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-teal-500 hover:bg-teal-400 text-slate-950 text-base font-bold px-8 py-4 transition-all hover:shadow-xl hover:shadow-teal-500/30 hover:-translate-y-0.5"
            >
              Quero me inscrever
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#metodo"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 text-white/90 hover:bg-white/10 text-base font-semibold px-8 py-4 transition-colors backdrop-blur"
            >
              Conhecer o método
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <Headphones className="w-4 h-4 text-teal-400" /> Aulas ao vivo + prática diária
            </span>
            <span className="flex items-center gap-2">
              <Play className="w-4 h-4 text-teal-400" /> Do básico ao avançado
            </span>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="absolute -inset-6 bg-gradient-to-tr from-teal-500/20 to-amber-400/10 rounded-[2.5rem] blur-2xl" />
          <img
            src="https://images.pexels.com/photos/6671599/pexels-photo-6671599.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Giovanna dando aula de inglês online"
            className="relative rounded-[2rem] w-full object-cover aspect-[4/5] shadow-2xl ring-1 ring-white/10"
          />
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl px-5 py-4 flex items-center gap-3">
            <span className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <Headphones className="w-5 h-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900">Shadowing diário</p>
              <p className="text-xs text-slate-500">15 min por dia mudam tudo</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
