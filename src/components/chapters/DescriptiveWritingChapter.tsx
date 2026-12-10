import React, { useState } from 'react';
import {
  DESCRIPTIVE_CATEGORIES,
  FILL_BLANK_EXERCISES,
  SENTENCE_REWRITE_EXERCISES,
} from '../../data/curriculumCore';
import { AutoTextarea } from '../StationeryDecor';

interface DescriptiveWritingChapterProps {
  work: Record<string, string>;
  onUpdateWork: (key: string, value: string) => void;
}

export function DescriptiveWritingChapter({
  work,
  onUpdateWork,
}: DescriptiveWritingChapterProps) {
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  const toggleReveal = (id: string) => {
    setRevealedAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-10">
      {/* Lesson Core Principle */}
      <section className="space-y-3 text-[15px] leading-relaxed text-[#433D46]">
        <p>
          Subjective adjectives like <span className="highlight-pink">pretty, nice, aesthetic, realistic, and luxurious</span> are opinions—not visual instructions. Two generation models (or two people!) imagine completely different faces, fabrics, and rooms from the word <em>“nice”</em>.
        </p>
        <p>
          Train your eye to describe <strong className="text-[#5B2542]">observable visual facts</strong>: bone structure, skin undertones, fabric weaves, architectural surfaces, and physical limb placement.
        </p>
      </section>

      {/* Side-by-Side Vague vs Specific Table across 14 Categories */}
      <section className="space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          14 Categories · Vague vs. Specific Visual Writing
        </h2>

        <div className="space-y-3">
          {DESCRIPTIVE_CATEGORIES.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#EAD2DF] bg-[#FFFDF8] p-4 sm:p-5"
            >
              <h3 className="font-hand text-2xl font-bold text-[#B8487D] mb-2.5">
                {item.category}
              </h3>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-[#ECC4CA] bg-[#FFF6F7] p-3.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9A3344]">
                    Vague (Forces AI to Guess)
                  </span>
                  <p className="mt-1 text-sm text-[#4D3B3E] line-through decoration-[#D85B91]/60">
                    {item.vague}
                  </p>
                </div>

                <div className="rounded-lg border border-[#B5DFBE] bg-[#F5FBF6] p-3.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#265A32]">
                    Observable Visual Description
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#2A4230]">
                    {item.specific}
                  </p>
                </div>
              </div>

              <p className="mt-2.5 text-xs text-[#6B5F66]">
                <strong>Why this works:</strong> {item.whyItWorks}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Fill-in-the-Blank Practice */}
      <section className="space-y-5 border-t border-[#EAD2DF] pt-7">
        <div>
          <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
            Exercise 1 · Fill-in-the-Blank Visual Upgrade
          </h2>
          <p className="mt-1 text-sm text-[#645960]">
            Write your own observable details first before peaking at the instructor sample.
          </p>
        </div>

        <div className="space-y-5">
          {FILL_BLANK_EXERCISES.map((ex, i) => {
            const val = work[ex.id] || '';
            const revealed = Boolean(revealedAnswers[ex.id]);
            return (
              <div
                key={ex.id}
                className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 space-y-3"
              >
                <p className="font-hand text-2xl font-bold text-[#B8487D]">
                  Prompt Template {i + 1}
                </p>
                <p className="rounded-md bg-[#FAF2F6] p-3.5 text-sm leading-relaxed text-[#3A3138]">
                  {ex.promptTemplate}
                </p>
                <div className="text-xs text-[#73646D]">
                  <strong>Clues:</strong> {ex.hints.join(' · ')}
                </div>

                <AutoTextarea
                  value={val}
                  onChange={(e) => onUpdateWork(ex.id, e.target.value)}
                  placeholder="Write your completed sentence here with real visual details..."
                />

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => toggleReveal(ex.id)}
                    className="text-xs font-semibold text-[#D85B91] hover:underline"
                  >
                    {revealed ? 'Hide Instructor Sample' : 'Compare With Instructor Sample'}
                  </button>
                  <span className="text-xs text-[#8C7983]">Saved locally as you type</span>
                </div>

                {revealed && (
                  <div className="rounded-lg border border-[#E5D9F2] bg-[#F8F4FC] p-3.5 text-sm text-[#3E354C]">
                    <strong>Instructor Sample:</strong> {ex.sampleAnswer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Sentence Improvement & Independent Writing */}
      <section className="space-y-5 border-t border-[#EAD2DF] pt-7">
        <div>
          <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
            Exercise 2 · Rewrite Weak Prompts &amp; Independent Practice
          </h2>
          <p className="mt-1 text-sm text-[#645960]">
            Practice replacing subjective buzzwords independently. Answers stay hidden until you choose to compare.
          </p>
        </div>

        {SENTENCE_REWRITE_EXERCISES.map((ex, i) => {
          const val = work[ex.id] || '';
          const revealed = Boolean(revealedAnswers[ex.id]);
          return (
            <div
              key={ex.id}
              className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 space-y-3"
            >
              <p className="font-hand text-2xl font-bold text-[#B8487D]">
                Sentence Upgrade {i + 1}
              </p>
              <div className="rounded-md border border-[#ECC4CA] bg-[#FFF6F7] p-3 text-sm text-[#573439]">
                <strong>Weak Original:</strong> “{ex.weakPrompt}”
              </div>
              <p className="text-sm text-[#4F4852]">{ex.diagnosisPrompt}</p>

              <AutoTextarea
                value={val}
                onChange={(e) => onUpdateWork(ex.id, e.target.value)}
                placeholder="Write your upgraded, observable version here..."
              />

              <button
                type="button"
                onClick={() => toggleReveal(ex.id)}
                className="text-xs font-semibold text-[#D85B91] hover:underline"
              >
                {revealed ? 'Hide Instructor Comparison' : 'Reveal Instructor Comparison & Checklist'}
              </button>

              {revealed && (
                <div className="space-y-2 rounded-lg border border-[#E5D9F2] bg-[#F8F4FC] p-4 text-sm text-[#3E354C]">
                  <p>
                    <strong>Target Criteria:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    {ex.teacherTargetChecklist.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <p className="pt-2">
                    <strong>Instructor Example:</strong> {ex.instructorExample}
                  </p>
                </div>
              )}
            </div>
          );
        })}

        {/* Independent Assignment */}
        <div className="rounded-xl border border-[#D4AF77]/70 bg-[#FFFDF6] p-5 space-y-3">
          <h3 className="font-hand text-2xl font-bold text-[#5B4322]">
            Independent Writing Assignment · Describe Your Signature Room
          </h3>
          <p className="text-sm text-[#4D454A]">
            Without using the words <em>aesthetic, cozy, cute, pretty, modern,</em> or <em>luxury</em>, write a 3-sentence visual description of a real bedroom or creative studio (name at least 4 surface materials, 2 furniture shapes, and 1 light source).
          </p>
          <AutoTextarea
            value={work['desc-independent-room'] || ''}
            onChange={(e) => onUpdateWork('desc-independent-room', e.target.value)}
            placeholder="Write your independent scene description here..."
          />
        </div>
      </section>
    </div>
  );
}
