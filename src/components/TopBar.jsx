import { Volume2, VolumeX, Radio, KeyRound } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export function TopBar({ engineStarted, muted, onToggleMute }) {
  const handleHorn = () => {
    soundEngine.playHorn();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#4A7729]/30 bg-[#0F140D]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
              engineStarted
                ? 'border-[#A8C686]/60 bg-[#4A7729]/40 text-[#B4E33D]'
                : 'border-[#4A7729]/40 bg-[#1A2416] text-[#A8C686]'
            }`}
          >
            <KeyRound className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold tracking-wide text-[#F2F7EE]">
                ABACATE
              </span>
              <span className="font-mono-tech rounded bg-[#2D4F1E]/80 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#A8C686] border border-[#4A7729]/40">
                CNN4B19
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#A8C686]/80">
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  engineStarted ? 'bg-[#B4E33D] animate-pulse' : 'bg-amber-400/80'
                }`}
              />
              <span>{engineStarted ? 'Motor ligado · Cápsula aberta' : 'Aguardando partida'}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleHorn}
            title="Dar uma buzinadinha"
            className="flex h-10 items-center gap-1.5 rounded-xl border border-[#4A7729]/50 bg-[#192315] px-3 text-xs font-semibold text-[#A8C686] transition active:scale-95 hover:border-[#A8C686]/60 hover:text-[#F2F7EE]"
          >
            <Radio className="h-3.5 w-3.5" />
            <span className="hidden xs:inline">Bi-bi!</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Ativar som' : 'Silenciar som'}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition active:scale-95 ${
              muted
                ? 'border-red-500/40 bg-red-950/30 text-red-300'
                : 'border-[#4A7729]/50 bg-[#192315] text-[#A8C686] hover:text-[#F2F7EE]'
            }`}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
