import { useEffect, useRef, useState } from 'react';
import { Award, PartyPopper, RotateCcw, HeartHandshake, ArrowUp } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

function GreenConfettiCanvas({ triggerKey }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!triggerKey) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colors = ['#A8C686', '#B4E33D', '#4A7729', '#2D4F1E', '#E9F5DB', '#82C91E'];
    const pieces = Array.from({ length: 130 }, () => ({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * window.innerHeight * 0.45,
      w: 7 + Math.random() * 7,
      h: 5 + Math.random() * 9,
      vx: (Math.random() - 0.5) * 4.5,
      vy: 2.8 + Math.random() * 4.2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.22,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
    }));

    let frameId;
    let startTime = performance.now();
    const duration = 4600;

    const render = (now) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let active = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.055; // gravity
        p.vx *= 0.992;
        p.rot += p.vRot;

        if (elapsed > duration - 1200) {
          p.alpha = Math.max(0, (duration - elapsed) / 1200);
        }

        if (p.y < window.innerHeight + 40 && p.alpha > 0.01) {
          active = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }

      if (active && elapsed < duration) {
        frameId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    frameId = requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [triggerKey]);

  if (!triggerKey) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}

export function OwnershipPact() {
  const [assumed, setAssumed] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);

  const handleAssume = () => {
    setAssumed(true);
    setConfettiKey((k) => k + 1);
    soundEngine.playCelebration();
  };

  const todayFormatted = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return (
    <section className="px-4 pb-16 pt-8 sm:pb-24">
      <GreenConfettiCanvas triggerKey={confettiKey} />

      <div className="mx-auto max-w-2xl">
        <div
          className={`relative overflow-hidden rounded-3xl border p-6 shadow-2xl transition-all sm:p-8 ${
            assumed
              ? 'border-[#B4E33D]/70 bg-gradient-to-b from-[#233819] via-[#172312] to-[#0F140D]'
              : 'border-[#4A7729]/50 bg-gradient-to-b from-[#172113] to-[#0F140D]'
          }`}
        >
          {/* Decorative stamp when assumed */}
          {assumed && (
            <div className="mb-4 flex justify-center">
              <span className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#B4E33D] bg-[#B4E33D]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#B4E33D]">
                <Award className="h-4 w-4" />
                Bastão Passado Oficialmente
              </span>
            </div>
          )}

          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A8C686]/40 bg-[#2D4F1E]/60 text-[#B4E33D]">
              {assumed ? <PartyPopper className="h-7 w-7" /> : <HeartHandshake className="h-7 w-7" />}
            </div>

            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#A8C686]">
              Termo de Posse Simbólico · CNN4B19
            </span>

            <h2 className="font-display mt-2 text-2xl font-bold text-[#F2F7EE] sm:text-3xl">
              {assumed
                ? 'O Abacate agora é oficialmente seu, Gabriel!'
                : 'Pronto para assumir essa lenda?'}
            </h2>

            {!assumed ? (
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#C7D9BE]">
                Eu, antigo guardião do Fiat Palio verde mais famoso do pedaço, entrego hoje as
                chaves, o grave do porta-malas e 22 capítulos de história para você escrever os
                próximos quilômetros.
              </p>
            ) : (
              <div className="mx-auto mt-4 max-w-lg space-y-3 text-sm leading-relaxed text-[#DCEAD5]">
                <p>
                  <strong className="text-[#B4E33D]">Boa sorte nessa nova fase com o Abacate!</strong>{' '}
                  Que ele te leve sempre em segurança, renda muita resenha boa, playlists no
                  Roadstar BT e quilômetros inesquecíveis.
                </p>
                <div className="rounded-2xl border border-[#4A7729]/50 bg-[#0F140D]/75 p-4 text-left font-mono-tech text-xs text-[#A8C686]">
                  <div className="flex justify-between gap-2 border-b border-[#4A7729]/30 pb-2">
                    <span>NOVO PILOTO:</span>
                    <span className="font-bold text-[#F2F7EE]">GABRIEL</span>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#4A7729]/30 py-2">
                    <span>MÁQUINA:</span>
                    <span className="font-bold text-[#B4E33D]">PALIO “ABACATE”</span>
                  </div>
                  <div className="flex justify-between gap-2 pt-2">
                    <span>DATA DA POSSE:</span>
                    <span className="font-bold text-[#F2F7EE]">{todayFormatted}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CTA Button */}
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {!assumed ? (
              <button
                type="button"
                onClick={handleAssume}
                className="animate-pulse-glow font-display flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#4A7729] via-[#74B83D] to-[#4A7729] px-6 py-4 text-base font-bold text-[#0F140D] shadow-xl transition active:scale-[0.98] hover:brightness-110 sm:w-auto"
              >
                <PartyPopper className="h-5 w-5" />
                <span>Assumir oficialmente a direção do Abacate</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setConfettiKey((k) => k + 1);
                    soundEngine.playCelebration();
                  }}
                  className="font-display flex w-full items-center justify-center gap-2 rounded-2xl bg-[#4A7729] px-5 py-3.5 text-sm font-bold text-[#0F140D] transition active:scale-95 hover:bg-[#5E9434] sm:w-auto"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Mais confete verde!</span>
                </button>
                <a
                  href="#memorias"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#4A7729]/60 bg-[#141D11] px-5 py-3.5 text-sm font-semibold text-[#A8C686] transition active:scale-95 hover:text-[#F2F7EE] sm:w-auto"
                >
                  <ArrowUp className="h-4 w-4" />
                  <span>Rever as 22 fotos</span>
                </a>
              </>
            )}
          </div>
        </div>

        <footer className="mt-8 text-center text-xs text-[#A8C686]/60">
          Feito com carinho, nostalgia e verde-abacate para o Gabriel · Abacate Memories
        </footer>
      </div>
    </section>
  );
}
