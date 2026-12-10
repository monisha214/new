import React, { useMemo, useState } from 'react';
import { VOCAB_ENTRIES, VocabCategory } from '../../data/curriculumCore';
import { PolaroidFrame } from '../PolaroidFrame';

const TABS: { id: VocabCategory | 'all'; label: string; count: number }[] = [
  { id: 'all', label: 'All Terms', count: VOCAB_ENTRIES.length },
  { id: 'framing', label: 'Camera Framing', count: VOCAB_ENTRIES.filter((v) => v.category === 'framing').length },
  { id: 'angles', label: 'Camera Angles', count: VOCAB_ENTRIES.filter((v) => v.category === 'angles').length },
  { id: 'lighting', label: 'Lighting', count: VOCAB_ENTRIES.filter((v) => v.category === 'lighting').length },
  { id: 'aesthetics', label: 'Visual Aesthetics', count: VOCAB_ENTRIES.filter((v) => v.category === 'aesthetics').length },
];

export function VisualVocabularyChapter({
  onOpenFlashcards,
}: {
  onOpenFlashcards: () => void;
}) {
  const [activeCategory, setActiveCategory] = useState<VocabCategory | 'all'>('framing');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return VOCAB_ENTRIES;
    return VOCAB_ENTRIES.filter((v) => v.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="space-y-8">
      {/* Intro Note */}
      <section className="space-y-3 text-[15px] leading-relaxed text-[#433D46]">
        <p>
          Welcome to Visual Vocabulary Class! Instead of guessing what the AI thinks “cinematic” or “cowboy shot” means, tap any Polaroid or studio framing diagram below to inspect it at full uncropped size and learn the exact phrase to use in your prompt.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#EBCAD9] bg-[#FFFDF8] p-3.5 text-xs text-[#645760]">
          <span>
            <strong>Studio Quality Standard:</strong> Six core reference photographs are paired with precision geometric camera &amp; lighting schematics so zero unrelated photos are ever stretched or mislabeled.
          </span>
          <button
            type="button"
            onClick={onOpenFlashcards}
            className="rounded-md bg-[#FCE4EC] px-3 py-1.5 font-semibold text-[#6D2B4C] hover:bg-[#F8C8DC] shrink-0"
          >
            Study With Flashcards →
          </button>
        </div>
      </section>

      {/* Interactive Category Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#EAD2DF] bg-[#FAF2F6] p-1.5">
        {TABS.map((t) => {
          const active = activeCategory === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveCategory(t.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-white text-[#5B2542] font-bold shadow-sm'
                  : 'text-[#5E545B] hover:text-[#3A3138]'
              }`}
            >
              {t.label} ({t.count})
            </button>
          );
        })}
      </div>

      {/* Polaroid & Studio Diagram Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <div key={item.id} className="flex flex-col">
            <PolaroidFrame
              title={item.term}
              caption={item.whenToUse}
              photoSrc={item.photoSrc}
              photoAlt={item.photoAlt}
              diagramKind={item.diagramKind}
              badgeText={item.photoSrc ? 'Studio Photo' : 'Studio Diagram'}
              tapeTone={idx % 2 === 0 ? 'pink' : 'lavender'}
            />
            <div className="mt-2.5 rounded-lg border border-[#EAD5E0] bg-[#FFFDF8] p-3 text-xs space-y-1.5">
              <p className="text-[#3E3842]">
                <strong className="text-[#B8487D]">Prompt phrasing:</strong> “{item.promptPhrase}”
              </p>
              <p className="text-[#6B5F66]">
                <strong>Watch out:</strong> {item.watchOut}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Asset Completeness Transparency Note (Section 24 compliance) */}
      <section className="rounded-xl border border-[#E5D2DC] bg-[#FFFDF9] p-4 text-xs text-[#6B5F66] leading-relaxed">
        <strong>Note on Additional Studio Photography Slots:</strong> The 6 live studio photographs included in this edition cover Close-Up, Full-Body (head-to-toe uncropped), Medium Golden-Hour, Low-Key Studio, Wide Café Establishing, and Luxury Campaign. All additional framing, angle, lighting, and aesthetic entries display precision studio diagrams so you never learn from misleading stock photos.
      </section>
    </div>
  );
}
