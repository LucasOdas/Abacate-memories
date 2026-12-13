import { useRef, useState, useEffect, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Maximize2,
  X,
  Gauge,
  Wrench,
  Camera,
  LayoutGrid,
  GalleryHorizontal,
  Lock,
} from 'lucide-react';
import { CHAPTERS, MEMORIES } from '../data/memories';
import { soundEngine } from '../utils/soundEngine';

function PolaroidCard({ memory, index, total, isFlipped, onToggleFlip, onZoom }) {
  return (
    <div className="w-[86vw] max-w-[380px] shrink-0 snap-center sm:w-[390px]">
      <div className="perspective-1200 relative h-[540px] w-full sm:h-[560px]">
        <div
          className={`preserve-3d relative h-full w-full transition-transform duration-500 ease-out ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT FACE - Modern Polaroid */}
          <div
            onClick={() => onToggleFlip(memory.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleFlip(memory.id);
              }
            }}
            className="backface-hidden absolute inset-0 flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#4A7729]/50 bg-[#172013] p-3.5 shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
          >
            {/* Header Strip */}
            <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
              <span className="font-mono-tech rounded-full bg-[#2D4F1E]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#B4E33D]">
                {memory.dateTag}
              </span>
              <span className="font-mono-tech text-[11px] font-semibold text-[#A8C686]/80">
                #{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>

            {/* Photo Frame */}
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#4A7729]/35 bg-[#0B0F0A]">
              <img
                src={memory.photo}
                alt={memory.title}
                loading={index < 3 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover object-center transition duration-500"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F140D]/80 to-transparent" />

              {/* Zoom button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onZoom(memory);
                }}
                aria-label="Ampliar foto"
                className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0F140D]/75 text-[#F2F7EE] backdrop-blur-md transition active:scale-90 hover:bg-[#2D4F1E]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>

              {/* Flip prompt badge */}
              <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-full border border-[#A8C686]/40 bg-[#0F140D]/85 px-3 py-1 text-[11px] font-semibold text-[#B4E33D] backdrop-blur-md">
                <RotateCw className="h-3 w-3" />
                <span>Toque p/ bastidores</span>
              </div>
            </div>

            {/* Polaroid Caption Area */}
            <div className="mt-3 px-1 pb-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A8C686]/80">
                {memory.chapterLabel}
              </p>
              <h3 className="font-display mt-0.5 text-lg font-bold leading-snug text-[#F2F7EE]">
                {memory.title}
              </h3>
              <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#C9DAC1]">
                {memory.shortCaption}
              </p>
            </div>
          </div>

          {/* BACK FACE - Backstage, Emotional KM & Care Tip */}
          <div
            onClick={() => onToggleFlip(memory.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleFlip(memory.id);
              }
            }}
            className="backface-hidden rotate-y-180 absolute inset-0 flex cursor-pointer flex-col justify-between overflow-y-auto rounded-3xl border border-[#A8C686]/50 bg-gradient-to-b from-[#1E2B18] via-[#151E11] to-[#10160E] p-5 shadow-[0_18px_45px_rgba(0,0,0,0.65)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#4A7729]/40 pb-3">
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#B4E33D]">
                  Bastidores · Memória #{String(memory.id).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFlip(memory.id);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#4A7729]/50 bg-[#0F140D]/70 px-2.5 py-1 text-[11px] font-semibold text-[#A8C686]"
                >
                  <RotateCw className="h-3 w-3" />
                  <span>Foto</span>
                </button>
              </div>

              <h3 className="font-display mt-3.5 text-xl font-bold leading-snug text-[#F2F7EE]">
                {memory.title}
              </h3>

              {/* Story */}
              <p className="mt-3 text-sm leading-relaxed text-[#DCE8D6]">{memory.backstage}</p>

              {/* Scene details */}
              <div className="mt-4 rounded-2xl border border-[#4A7729]/35 bg-[#0F140D]/60 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#A8C686]">
                  <Camera className="h-3.5 w-3.5" />
                  <span>O que tem nessa cena</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#B9CCB1]">{memory.sceneDetails}</p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {/* Emotional KM */}
              <div className="flex items-center justify-between rounded-xl border border-[#4A7729]/40 bg-[#2D4F1E]/35 px-3.5 py-2.5">
                <span className="flex items-center gap-2 text-xs font-semibold text-[#A8C686]">
                  <Gauge className="h-4 w-4 text-[#B4E33D]" />
                  Km Emocional
                </span>
                <span className="font-mono-tech text-xs font-bold text-[#F2F7EE]">
                  {memory.emotionalKm}
                </span>
              </div>

              {/* Care Tip */}
              <div className="rounded-2xl border border-[#B4E33D]/30 bg-[#1B2914] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B4E33D]">
                  <Wrench className="h-3.5 w-3.5" />
                  <span>Dica pro Gabriel</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#E3EFE0]">{memory.careTip}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MemoryTimeline({ unlocked, onUnlockRequest }) {
  const [activeChapter, setActiveChapter] = useState('all');
  const [viewMode, setViewMode] = useState('carousel'); // 'carousel' | 'grid'
  const [flippedIds, setFlippedIds] = useState({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomedMemory, setZoomedMemory] = useState(null);

  const trackRef = useRef(null);

  const filteredMemories = useMemo(() => {
    if (activeChapter === 'all') return MEMORIES;
    return MEMORIES.filter((m) => m.chapter === activeChapter);
  }, [activeChapter]);

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeChapter, viewMode]);

  const handleToggleFlip = (id) => {
    soundEngine.playFlip();
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || !el.children.length) return;
    const cardWidth = el.children[0].getBoundingClientRect().width + 16; // gap-4 = 16px
    const idx = Math.round(el.scrollLeft / cardWidth);
    if (idx !== activeIndex && idx >= 0 && idx < filteredMemories.length) {
      setActiveIndex(idx);
    }
  };

  const scrollToIndex = (idx) => {
    const el = trackRef.current;
    if (!el || !el.children[idx]) return;
    el.children[idx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setActiveIndex(idx);
  };

  const zoomedIdx = zoomedMemory
    ? filteredMemories.findIndex((m) => m.id === zoomedMemory.id)
    : -1;

  return (
    <section id="memorias" className="relative py-8 sm:py-12">
      <div className="mx-auto max-w-2xl px-4">
        {/* Section Title */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#B4E33D]">
              Linha do Tempo · 22 Fotos Reais
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#F2F7EE] sm:text-3xl">
              As Memórias do Abacate
            </h2>
          </div>

          <div className="flex items-center rounded-xl border border-[#4A7729]/45 bg-[#151D12] p-1">
            <button
              type="button"
              onClick={() => setViewMode('carousel')}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                viewMode === 'carousel'
                  ? 'bg-[#4A7729] text-[#0F140D]'
                  : 'text-[#A8C686] hover:text-[#F2F7EE]'
              }`}
            >
              <GalleryHorizontal className="h-3.5 w-3.5" />
              <span>Stories</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                viewMode === 'grid'
                  ? 'bg-[#4A7729] text-[#0F140D]'
                  : 'text-[#A8C686] hover:text-[#F2F7EE]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Álbum (22)</span>
            </button>
          </div>
        </div>

        <p className="mt-2 text-sm text-[#B8CCB0]">
          Deslize com o dedo pelos cards e{' '}
          <strong className="text-[#B4E33D]">toque em qualquer foto</strong> para virar e descobrir os
          bastidores, a quilometragem emocional e uma dica exclusiva pra você.
        </p>

        {/* Chapter Filter Pills */}
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
          {CHAPTERS.map((chap) => {
            const active = activeChapter === chap.id;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => setActiveChapter(chap.id)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition active:scale-95 ${
                  active
                    ? 'border-[#B4E33D] bg-[#4A7729] text-[#0F140D]'
                    : 'border-[#4A7729]/40 bg-[#161F13] text-[#A8C686] hover:border-[#A8C686]/50'
                }`}
              >
                {chap.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Locked overlay prompt if user hasn't turned the key yet */}
      {!unlocked ? (
        <div className="mx-auto mt-6 max-w-2xl px-4">
          <div className="relative overflow-hidden rounded-3xl border border-[#4A7729]/50 bg-[#141C11] p-6 text-center shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A8C686]/30 bg-[#2D4F1E]/50 text-[#B4E33D]">
              <Lock className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-3 text-xl font-bold text-[#F2F7EE]">
              Ignição travada, Gabriel!
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#B8CCB0]">
              Você precisa dar a partida lá em cima para liberar o álbum completo com todas as 22
              histórias do Abacate.
            </p>
            <button
              type="button"
              onClick={onUnlockRequest}
              className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#4A7729] px-5 py-3 text-sm font-bold text-[#0F140D] transition active:scale-95 hover:bg-[#5B9233]"
            >
              Dar Partida Agora
            </button>
          </div>
        </div>
      ) : viewMode === 'carousel' ? (
        <>
          {/* Stories Progress Indicator */}
          <div className="mx-auto mt-4 max-w-2xl px-4">
            <div className="flex items-center gap-1">
              {filteredMemories.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  aria-label={`Ir para foto ${idx + 1}`}
                  onClick={() => scrollToIndex(idx)}
                  className={`h-1.5 flex-1 rounded-full transition-all ${
                    idx === activeIndex
                      ? 'bg-[#B4E33D]'
                      : idx < activeIndex
                        ? 'bg-[#4A7729]'
                        : 'bg-[#253320]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Swipeable Polaroid Track */}
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[7vw] pb-4 pt-1 sm:px-[calc(50vw-195px)]"
          >
            {filteredMemories.map((memory, idx) => (
              <PolaroidCard
                key={memory.id}
                memory={memory}
                index={idx}
                total={filteredMemories.length}
                isFlipped={!!flippedIds[memory.id]}
                onToggleFlip={handleToggleFlip}
                onZoom={(m) => setZoomedMemory(m)}
              />
            ))}
          </div>

          {/* Touch & Desktop Prev/Next Controls */}
          <div className="mx-auto mt-2 flex max-w-2xl items-center justify-between px-4">
            <button
              type="button"
              onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
              disabled={activeIndex === 0}
              className="flex h-11 items-center gap-1.5 rounded-xl border border-[#4A7729]/50 bg-[#161F13] px-4 text-xs font-semibold text-[#A8C686] transition active:scale-95 disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Anterior</span>
            </button>

            <span className="font-mono-tech text-xs font-semibold text-[#A8C686]">
              Memória {activeIndex + 1} de {filteredMemories.length}
            </span>

            <button
              type="button"
              onClick={() => scrollToIndex(Math.min(filteredMemories.length - 1, activeIndex + 1))}
              disabled={activeIndex === filteredMemories.length - 1}
              className="flex h-11 items-center gap-1.5 rounded-xl border border-[#4A7729]/50 bg-[#161F13] px-4 text-xs font-semibold text-[#A8C686] transition active:scale-95 disabled:opacity-35"
            >
              <span>Próxima</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </>
      ) : (
        /* Grid Mode showing all photos at a glance */
        <div className="mx-auto mt-5 grid max-w-2xl grid-cols-2 gap-3 px-4 sm:grid-cols-3">
          {filteredMemories.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setViewMode('carousel');
                setTimeout(() => scrollToIndex(idx), 60);
              }}
              className="group relative overflow-hidden rounded-2xl border border-[#4A7729]/40 bg-[#161F13] text-left transition active:scale-95 hover:border-[#B4E33D]/60"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#0B0F0A]">
                <img
                  src={m.photo}
                  alt={m.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-2.5">
                <span className="font-mono-tech text-[10px] font-bold text-[#B4E33D]">
                  #{String(m.id).padStart(2, '0')} · {m.dateTag}
                </span>
                <p className="mt-0.5 line-clamp-2 text-xs font-semibold text-[#F2F7EE]">
                  {m.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {zoomedMemory && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-black/95 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setZoomedMemory(null)}
        >
          <div className="flex items-center justify-between pb-2">
            <span className="font-mono-tech text-xs font-semibold text-[#B4E33D]">
              #{String(zoomedMemory.id).padStart(2, '0')} · {zoomedMemory.dateTag}
            </span>
            <button
              type="button"
              onClick={() => setZoomedMemory(null)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
              aria-label="Fechar ampliação"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomedMemory.photo}
              alt={zoomedMemory.title}
              className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain"
            />
          </div>

          <div
            className="mx-auto mt-3 w-full max-w-lg rounded-2xl border border-[#4A7729]/40 bg-[#151D12] p-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-display text-base font-bold text-[#F2F7EE]">
                {zoomedMemory.title}
              </h4>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={zoomedIdx <= 0}
                  onClick={() => setZoomedMemory(filteredMemories[zoomedIdx - 1])}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#4A7729]/50 text-[#A8C686] disabled:opacity-30"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={zoomedIdx >= filteredMemories.length - 1}
                  onClick={() => setZoomedMemory(filteredMemories[zoomedIdx + 1])}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#4A7729]/50 text-[#A8C686] disabled:opacity-30"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#C7D9BE]">{zoomedMemory.backstage}</p>
          </div>
        </div>
      )}
    </section>
  );
}
