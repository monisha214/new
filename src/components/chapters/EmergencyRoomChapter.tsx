import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { EMERGENCY_CASES, EmergencyCase } from '../../data/curriculumAdvanced';

const CATEGORIES: ('All' | EmergencyCase['category'])[] = [
  'All',
  'Character & Anatomy',
  'Framing & Composition',
  'Continuity & Editing',
  'Workflow & Models',
];

export function EmergencyRoomChapter() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | EmergencyCase['category']>('All');
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState<string>(EMERGENCY_CASES[0].id);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return EMERGENCY_CASES.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.issueTitle.toLowerCase().includes(q) ||
        item.whatHappened.toLowerCase().includes(q) ||
        item.howToImprove.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, search]);

  const activeCase =
    filtered.find((c) => c.id === activeId) || filtered[0] || EMERGENCY_CASES[0];

  return (
    <div className="space-y-7">
      <section className="space-y-2 text-[15px] leading-relaxed text-[#433D46]">
        <p>
          Welcome to the <strong className="text-[#B8487D]">Prompt Emergency Room</strong>—your triage desk when generations go sideways. Select the exact symptom you are seeing below for practical, specific fixes (never generic advice like <em>“just add more detail”</em>).
        </p>
      </section>

      {/* Filter & Search Bar */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#EAD2DF] bg-[#FAF2F6] p-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-white text-[#6D212E] font-bold shadow-sm'
                  : 'text-[#5E545B] hover:text-[#3A3138]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C94B63]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter symptoms (e.g., cropped, extra fingers, robotic, blending, tattoo)..."
            className="w-full rounded-lg border border-[#E5C5D5] bg-white py-2.5 pl-10 pr-4 text-sm text-[#3A3138] focus:border-[#C94B63] focus:outline-none"
          />
        </div>
      </div>

      {/* Symptom Selector + Diagnostic Chart */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left Symptom List (20 issues) */}
        <div className="lg:col-span-5 max-h-[540px] overflow-y-auto space-y-1.5 pr-1">
          {filtered.length === 0 ? (
            <p className="rounded-lg border border-[#EAD2DF] bg-white p-4 text-sm text-[#7A6B73]">
              No matching symptoms found.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const selected = item.id === activeCase.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                    selected
                      ? 'border-[#C94B63] bg-[#FCEBEC] text-[#6D212E] font-semibold'
                      : 'border-[#EAD2DF] bg-[#FFFDF8] text-[#453F48] hover:bg-[#FAF2F6]'
                  }`}
                >
                  <span className="text-xs opacity-75 mr-1.5 tabular-nums">
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm">{item.issueTitle}</span>
                </button>
              );
            })
          )}
        </div>

        {/* Right Diagnostic Clipboard */}
        <div className="lg:col-span-7 rounded-xl border-2 border-[#E7BAC2] bg-[#FFFDF8] p-5 sm:p-6 space-y-5 shadow-sm">
          <div className="border-b border-[#F0D5DA] pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#B83E53]">
              ER Triage Chart · {activeCase.category}
            </span>
            <h2 className="mt-1 font-hand text-3xl font-bold text-[#3A3138]">
              “{activeCase.issueTitle}”
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-[#433D46]">
            <div>
              <h3 className="font-hand text-2xl font-bold text-[#B83E53]">What happened?</h3>
              <p className="mt-0.5">{activeCase.whatHappened}</p>
            </div>

            <div>
              <h3 className="font-hand text-2xl font-bold text-[#B83E53]">Why might this happen?</h3>
              <p className="mt-0.5">{activeCase.whyItHappens}</p>
            </div>

            <div className="rounded-lg border border-[#EAD2DF] bg-[#FAF2F6] p-3.5">
              <h3 className="font-hand text-2xl font-bold text-[#5B2542]">What should I check first?</h3>
              <p className="mt-0.5">{activeCase.checkFirst}</p>
            </div>

            <div className="rounded-lg border border-[#B5DFBE] bg-[#EDF7EF] p-3.5 text-[#224B2B]">
              <h3 className="font-hand text-2xl font-bold text-[#1E4727]">
                How can I improve my instructions?
              </h3>
              <p className="mt-0.5">{activeCase.howToImprove}</p>
            </div>

            <div>
              <h3 className="font-hand text-2xl font-bold text-[#6B5A62]">
                What limitations might prompting not resolve?
              </h3>
              <p className="mt-0.5 text-[#554C52]">{activeCase.promptLimitations}</p>
            </div>

            <div className="rounded-lg border border-[#EED3A8] bg-[#FDF6E9] p-3.5 text-[#5B4322]">
              <h3 className="font-hand text-2xl font-bold text-[#4B3619]">
                When should I try a different generation model or workflow?
              </h3>
              <p className="mt-0.5">{activeCase.whenToSwitch}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
