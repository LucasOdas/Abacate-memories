import { useState } from 'react';
import { KeyRound, Volume2, VolumeX, Sparkles, ChevronDown, Gauge } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export function HeroIgnition({ engineStarted, muted, onToggleMute, onStartEngine }) {
  const [cranking, setCranking] = useState(false);

  const handleIgnition = () => {
    if (cranking) return;
    if (engineStarted) {
      soundEngine.playHorn();
      const el = document.getElementById('memorias');
      el?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setCranking(true);
    soundEngine.playIgnition();

    setTimeout(() => {
      setCranking(false);
      onStartEngine();
      setTimeout(() => {
        const el = document.getElementById('memorias');
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 450);
    }, 1150);
  };

  return (
    <section className="relative overflow-hidden px-4 pb-12 pt-8 sm:pt-12">
      {/* Decorative ambient avocado glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#4A7729]/25 blur-3xl" />

      <div className="mx-auto max-w-2xl">
        {/* Top Tag */}
        <div className="mb-5 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A8C686]/30 bg-[#182214]/90 px-3.5 py-1.5 text-xs font-medium text-[#A8C686] shadow-lg">
            <Sparkles className="h-3.5 w-3.5 text-[#B4E33D]" />
            <span>Cápsula do Tempo · Edição Passagem de Bastão</span>
          </div>
        </div>

        {/* Main Hero Card */}
        <div
          className={`relative overflow-hidden rounded-3xl border border-[#4A7729]/45 bg-gradient-to-b from-[#182314] via-[#131B10] to-[#0F140D] p-5 shadow-2xl sm:p-8 ${
            cranking ? 'animate-engine-rumble' : ''
          }`}
        >
          {/* Preview Banner Photo with dark overlay */}
          <div className="relative mb-6 overflow-hidden rounded-2xl border border-[#4A7729]/40">
            <img
              src={`${import.meta.env.BASE_URL}photos/abacate-01.jpg`}
              alt="Fiat Palio Verde Abacate na EsteticarPRO"
              className="h-52 w-full object-cover object-center sm:h-64"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F140D] via-[#0F140D]/35 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
              <div>
                <span className="font-mono-tech inline-block rounded-md bg-[#0F140D]/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#B4E33D] backdrop-blur">
                  Fiat Palio · Verde Abacate
                </span>
                <p className="mt-1 text-xs text-[#E4EFE0]/90">
                  De “Azeitona” a lenda urbana · 22 registros reais
                </p>
              </div>
              <span className="font-mono-tech rounded-lg border border-[#A8C686]/30 bg-[#182214]/90 px-2.5 py-1 text-[11px] font-bold text-[#F2F7EE]">
                14.000 km*
              </span>
            </div>
          </div>

          {/* Impact Title */}
          <h1 className="font-display text-center text-3xl font-bold leading-tight tracking-tight text-[#F2F7EE] sm:text-4xl">
            Bem-vindo ao volante do{' '}
            <span className="bg-gradient-to-r from-[#A8C686] via-[#B4E33D] to-[#A8C686] bg-clip-text text-transparent">
              Abacate
            </span>
            , Gabriel!
          </h1>

          <p className="mx-auto mt-3.5 max-w-lg text-center text-sm leading-relaxed text-[#C7D9BE] sm:text-base">
            Isso aqui não é só um carro — é um sobrevivente cheio de história, grave no
            porta-malas e carisma de sobra. Gira a chave aí embaixo para destravar as memórias e
            assumir oficialmente o cockpit.
          </p>

          {/* Mini Dashboard Cluster inspired by abacate-08.jpg */}
          <div className="mt-6 rounded-2xl border border-[#4A7729]/40 bg-[#0B0F0A]/90 p-4">
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#A8C686]/80">
              <span className="flex items-center gap-1.5">
                <Gauge className="h-3.5 w-3.5 text-[#B4E33D]" />
                PAINEL VERDE FIRE
              </span>
              <span>{cranking ? 'DANDO PARTIDA...' : engineStarted ? '900 RPM · PRONTO' : 'IGNIÇÃO OFF'}</span>
            </div>

            {/* Simulated RPM/Glow bar */}
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#1B2617]">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  cranking
                    ? 'w-11/12 bg-gradient-to-r from-[#4A7729] via-[#B4E33D] to-amber-300'
                    : engineStarted
                      ? 'w-1/3 bg-gradient-to-r from-[#4A7729] to-[#B4E33D]'
                      : 'w-0 bg-[#4A7729]'
                }`}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#A8C686]">
              <span className="flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    engineStarted || cranking ? 'bg-[#B4E33D] shadow-[0_0_8px_#B4E33D]' : 'bg-[#2D4F1E]'
                  }`}
                />
                Roadstar BT: {engineStarted ? 'Pareado' : 'Standby'}
              </span>
              <span className="font-mono-tech text-[#A8C686]/70">FASTEN SEAT BELT</span>
            </div>
          </div>

          {/* Primary Ignition CTA */}
          <div className="mt-6 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={handleIgnition}
              disabled={cranking}
              className={`group relative flex w-full items-center justify-center gap-3 rounded-2xl px-6 py-4 text-base font-bold transition active:scale-[0.98] sm:w-auto sm:min-w-[300px] ${
                engineStarted
                  ? 'border border-[#A8C686]/60 bg-[#2D4F1E] text-[#F2F7EE] hover:bg-[#3A6527]'
                  : 'animate-pulse-glow bg-gradient-to-r from-[#4A7729] via-[#5E9434] to-[#4A7729] text-[#0F140D] shadow-xl hover:brightness-110'
              }`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-500 ${
                  cranking
                    ? 'rotate-90 bg-[#0F140D] text-[#B4E33D]'
                    : engineStarted
                      ? 'rotate-45 bg-[#0F140D]/50 text-[#B4E33D]'
                      : 'bg-[#0F140D]/20 text-[#0F140D] group-hover:rotate-12'
                }`}
              >
                <KeyRound className="h-5 w-5" />
              </span>
              <span className="font-display tracking-wide">
                {cranking
                  ? 'GIRANDO A CHAVE... VRUMMM!'
                  : engineStarted
                    ? 'Motor Ligado! Ver Memórias'
                    : 'Girar a Chave / Dar Partida'}
              </span>
            </button>

            <div className="flex items-center gap-4 text-xs text-[#A8C686]/80">
              <button
                type="button"
                onClick={onToggleMute}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition hover:bg-[#1E2B19] hover:text-[#F2F7EE]"
              >
                {muted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-red-300" />
                    <span>Som silenciado (toque p/ ativar)</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-[#B4E33D]" />
                    <span>Áudio ligado (aumente o volume!)</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {engineStarted && (
            <div className="mt-5 flex justify-center">
              <a
                href="#memorias"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#B4E33D] animate-bounce"
              >
                <span>Deslize para a linha do tempo</span>
                <ChevronDown className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
