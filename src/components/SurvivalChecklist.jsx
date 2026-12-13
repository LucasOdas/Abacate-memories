import { useEffect, useState } from 'react';
import { Check, ClipboardCheck } from 'lucide-react';
import { SURVIVAL_CHECKLIST } from '../data/memories';
import { soundEngine } from '../utils/soundEngine';

const STORAGE_KEY = 'abacate_gabriel_checklist_v1';

export function SurvivalChecklist() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [checked]);

  const toggleItem = (id) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (next[id]) soundEngine.playCheck();
      return next;
    });
  };

  const completedCount = SURVIVAL_CHECKLIST.filter((item) => checked[item.id]).length;
  const totalCount = SURVIVAL_CHECKLIST.length;
  const allDone = completedCount === totalCount;

  return (
    <section className="px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#B4E33D]">
              Juramento do Piloto
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#F2F7EE] sm:text-3xl">
              Manual de Sobrevivência do Novo Dono
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#4A7729]/50 bg-[#172213] px-3.5 py-1.5 text-xs font-bold text-[#B4E33D]">
            <ClipboardCheck className="h-4 w-4" />
            <span>
              {completedCount}/{totalCount} cumpridos
            </span>
          </div>
        </div>

        <p className="mt-2 text-sm text-[#B8CCB0]">
          Antes de assinar o termo lá embaixo, toque nos itens para firmar o compromisso com o
          Abacate:
        </p>

        {/* Checklist Items */}
        <div className="mt-5 space-y-3">
          {SURVIVAL_CHECKLIST.map((item) => {
            const isChecked = !!checked[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition active:scale-[0.99] ${
                  isChecked
                    ? 'border-[#B4E33D]/60 bg-[#2D4F1E]/35 shadow-lg'
                    : 'border-[#4A7729]/40 bg-[#151D12] hover:border-[#A8C686]/50'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition ${
                    isChecked
                      ? 'border-[#B4E33D] bg-[#B4E33D] text-[#0F140D]'
                      : 'border-[#4A7729] bg-[#0F140D]'
                  }`}
                >
                  {isChecked && <Check className="h-4 w-4 stroke-[3]" />}
                </span>

                <div className="flex-1">
                  <p
                    className={`text-sm font-bold transition sm:text-base ${
                      isChecked ? 'text-[#B4E33D]' : 'text-[#F2F7EE]'
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#B9CCB1]">{item.detail}</p>
                </div>
              </button>
            );
          })}
        </div>

        {allDone && (
          <div className="mt-4 rounded-2xl border border-[#B4E33D]/50 bg-[#2D4F1E]/45 p-3.5 text-center text-xs font-semibold text-[#E8F5E1]">
            100% aprovado! Você já domina as leis sagradas do Abacate, Gabriel. Pode ir para o
            termo final!
          </div>
        )}
      </div>
    </section>
  );
}
