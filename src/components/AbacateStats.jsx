import { useEffect, useRef, useState } from 'react';
import { Award, ShieldCheck, Music, Sparkles, Fuel } from 'lucide-react';
import { ABACATE_STATS } from '../data/memories';

export function AbacateStats() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-3xl border border-[#4A7729]/45 bg-gradient-to-b from-[#172113] to-[#11170E] p-5 shadow-2xl sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#B4E33D]">
                Telemetria Oficial
              </span>
              <h2 className="font-display mt-1 text-2xl font-bold text-[#F2F7EE] sm:text-3xl">
                Ficha Técnica & Status
              </h2>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#A8C686]/30 bg-[#2D4F1E]/60 text-[#B4E33D]">
              <Award className="h-5 w-5" />
            </div>
          </div>

          {/* Quick Spec Pills */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-2xl border border-[#4A7729]/35 bg-[#0F140D]/80 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A8C686]/70">
                Modelo
              </p>
              <p className="font-display mt-0.5 text-sm font-bold text-[#F2F7EE]">
                Palio G1 2P
              </p>
            </div>
            <div className="rounded-2xl border border-[#4A7729]/35 bg-[#0F140D]/80 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A8C686]/70">
                Identidade
              </p>
              <p className="font-display mt-0.5 text-sm font-bold text-[#B4E33D]">
                Ex-Azeitona
              </p>
            </div>
            <div className="rounded-2xl border border-[#4A7729]/35 bg-[#0F140D]/80 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A8C686]/70">
                Áudio
              </p>
              <p className="font-display mt-0.5 text-sm font-bold text-[#F2F7EE]">
                Roadstar BT
              </p>
            </div>
            <div className="rounded-2xl border border-[#4A7729]/35 bg-[#0F140D]/80 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A8C686]/70">
                Rodas
              </p>
              <p className="font-display mt-0.5 text-sm font-bold text-[#F2F7EE]">
                Fiat Black
              </p>
            </div>
          </div>

          {/* Gamified Progress Bars */}
          <div className="mt-6 space-y-4">
            {ABACATE_STATS.map((stat, idx) => (
              <div key={stat.label} className="space-y-1.5">
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <span className="text-sm font-bold text-[#F2F7EE]">{stat.label}</span>
                    <p className="text-[11px] text-[#A8C686]/80">{stat.badge}</p>
                  </div>
                  <span className="font-mono-tech text-sm font-bold text-[#B4E33D]">
                    {stat.value}%
                  </span>
                </div>

                <div className="h-3 w-full overflow-hidden rounded-full border border-[#4A7729]/35 bg-[#0B0F0A]">
                  <div
                    style={{
                      width: visible ? `${stat.value}%` : '0%',
                      transitionDelay: `${idx * 100}ms`,
                    }}
                    className={`h-full rounded-full bg-gradient-to-r ${stat.color} transition-all duration-1000 ease-out`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Equipment highlights */}
          <div className="mt-6 grid gap-2.5 border-t border-[#4A7729]/35 pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 rounded-xl bg-[#0F140D]/70 px-3 py-2.5 text-xs text-[#C7D9BE]">
              <Sparkles className="h-4 w-4 shrink-0 text-[#B4E33D]" />
              <span>EsteticarPRO Certified</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl bg-[#0F140D]/70 px-3 py-2.5 text-xs text-[#C7D9BE]">
              <Music className="h-4 w-4 shrink-0 text-[#B4E33D]" />
              <span>Subwoofer Verde no Mala</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl bg-[#0F140D]/70 px-3 py-2.5 text-xs text-[#C7D9BE]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#B4E33D]" />
              <span>Faróis Máscara Negra</span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 text-[11px] text-[#A8C686]/75">
            <Fuel className="h-3.5 w-3.5 shrink-0" />
            <span>
              *Obs.: o hodômetro emocional continua contando a partir do seu primeiro rolê, Gabriel.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
