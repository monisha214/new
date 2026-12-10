import React, { useState } from 'react';
import { ANATOMY_COMPONENTS, ANATOMY_EXERCISES } from '../../data/curriculumCore';

interface PromptAnatomyChapterProps {
  answers: Record<string, number>;
  onSelectAnswer: (exerciseId: string, optionIndex: number) => void;
}

export function PromptAnatomyChapter({
  answers,
  onSelectAnswer,
}: PromptAnatomyChapterProps) {
  const [selectedId, setSelectedId] = useState<string>(ANATOMY_COMPONENTS[0].id);

  const selectedComponent =
    ANATOMY_COMPONENTS.find((c) => c.id === selectedId) || ANATOMY_COMPONENTS[0];

  return (
    <div className="space-y-10">
      {/* Lesson Intro */}
      <section className="space-y-3 text-[15px] leading-relaxed text-[#433D46]">
        <p>
          Think of a prompt like tailoring a couture garment: every measurement has a purpose, yet you do not wear every accessory on every occasion. Below is a complete sample prompt dissected into <strong className="text-[#5B2542]">17 distinct building blocks</strong>. Tap any pastel-highlighted phrase to inspect why it is there—and when you can safely leave it out.
        </p>
      </section>

      {/* Interactive Pastel-Highlighted Sample Prompt + Detail Inspector */}
      <section className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 rounded-xl border border-[#E7C9D7] bg-[#FFFDF8] p-5 sm:p-6 shadow-sm">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
              Dissected Sample Prompt
            </h2>
            <span className="text-xs text-[#7C6872]">Tap any colored phrase</span>
          </div>

          <p className="text-[16px] leading-[2.25] text-[#3A3138]">
            {ANATOMY_COMPONENTS.map((comp) => {
              const isSelected = comp.id === selectedId;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedId(comp.id)}
                  style={{
                    backgroundColor: comp.pastelBg,
                    borderColor: isSelected ? comp.textColor : comp.pastelBorder,
                    color: comp.textColor,
                  }}
                  className={`mx-0.5 my-0.5 inline rounded px-2 py-0.5 text-left border transition-all duration-150 ${
                    isSelected ? 'ring-2 ring-[#D85B91] font-semibold' : 'hover:opacity-90'
                  }`}
                >
                  {comp.samplePhrase}
                </button>
              );
            })}
          </p>
        </div>

        {/* Selected Component Inspector */}
        <div
          style={{ backgroundColor: selectedComponent.pastelBg }}
          className="lg:col-span-5 rounded-xl border border-[#DFC0CF] p-5 sm:p-6"
        >
          <span
            style={{ color: selectedComponent.textColor }}
            className="text-xs font-semibold uppercase tracking-wider"
          >
            Component Inspector
          </span>
          <h3 className="mt-1 font-hand text-3xl font-bold text-[#3A3138]">
            {selectedComponent.label}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3E3842]">
            {selectedComponent.definition}
          </p>

          <div className="mt-4 space-y-3 border-t border-black/10 pt-4 text-sm">
            <div>
              <p className="font-semibold text-[#5B2542]">When it is necessary:</p>
              <p className="text-[#453F48] mt-0.5 leading-relaxed">
                {selectedComponent.whenNecessary}
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#5B2542]">When it can be omitted:</p>
              <p className="text-[#453F48] mt-0.5 leading-relaxed">
                {selectedComponent.whenOptional}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 17-Component Index */}
      <section className="space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          All 17 Prompt Components · Quick Reference
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ANATOMY_COMPONENTS.map((comp) => (
            <button
              key={comp.id}
              type="button"
              onClick={() => setSelectedId(comp.id)}
              className={`rounded-lg border p-3.5 text-left transition-colors ${
                selectedId === comp.id
                  ? 'border-[#D85B91] bg-[#FCE4EC]/40'
                  : 'border-[#EAD2DF] bg-[#FFFDF8] hover:border-[#D85B91]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: comp.pastelBg, borderColor: comp.pastelBorder }}
                  className="inline-block h-3.5 w-3.5 rounded-sm border shrink-0"
                />
                <span className="text-sm font-semibold text-[#3A3138]">{comp.label}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5F565E] line-clamp-2">
                {comp.definition}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Exercise: Spot the Missing Component */}
      <section className="space-y-5 border-t border-[#EAD2DF] pt-7">
        <div>
          <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
            Classroom Drill · Find the Missing Component
          </h2>
          <p className="mt-1 text-sm text-[#645960]">
            Read each incomplete prompt and intended goal, then choose the missing piece that explains why the output misses the mark.
          </p>
        </div>

        <div className="space-y-5">
          {ANATOMY_EXERCISES.map((ex, idx) => {
            const chosen = answers[ex.id];
            const hasAnswered = chosen !== undefined;
            const isCorrect = chosen === ex.correctIndex;

            return (
              <div
                key={ex.id}
                className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-hand text-2xl font-bold text-[#B8487D]">
                    Exercise {idx + 1} · {ex.title}
                  </h3>
                  <span className="text-xs text-[#7C6872]">Goal: {ex.goal}</span>
                </div>

                <div className="rounded-md bg-[#FAF2F6] px-4 py-3 text-sm italic text-[#3E3842] border border-[#EED9E3]">
                  “{ex.incompletePrompt}”
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  {ex.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const rightOpt = optIdx === ex.correctIndex;
                    let btnStyle = 'border-[#E5C5D5] bg-white text-[#4A444D] hover:bg-[#FCE4EC]/40';
                    if (hasAnswered && selected && rightOpt) {
                      btnStyle = 'border-[#5CA46D] bg-[#EDF7EF] text-[#22512D] font-semibold';
                    } else if (hasAnswered && selected && !rightOpt) {
                      btnStyle = 'border-[#D16B7A] bg-[#FCEBEC] text-[#7D222E] font-semibold';
                    } else if (hasAnswered && rightOpt) {
                      btnStyle = 'border-[#5CA46D] bg-[#F5FBF6] text-[#22512D]';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => onSelectAnswer(ex.id, optIdx)}
                        className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <div
                    className={`rounded-lg p-3.5 text-sm leading-relaxed ${
                      isCorrect
                        ? 'bg-[#EDF7EF] text-[#234F2C] border border-[#B5DFBE]'
                        : 'bg-[#FFF5F6] text-[#7D222E] border border-[#EBC0C7]'
                    }`}
                  >
                    <strong className="font-semibold">
                      {isCorrect ? 'Correct: ' : 'Look closer: '}
                    </strong>
                    {isCorrect ? ex.feedbackCorrect : ex.feedbackWrong}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
