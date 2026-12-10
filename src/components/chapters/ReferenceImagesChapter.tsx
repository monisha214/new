import React from 'react';
import { REFERENCE_EXERCISES } from '../../data/curriculumCore';

const REFERENCE_ROLES = [
  { role: 'Single-Reference Prompting', rule: 'Use one clear image to lock either identity OR style, and explicitly tell the model what is changing around it.' },
  { role: 'Multiple-Reference Prompting', rule: 'Label every uploaded file by number (Ref 1, Ref 2, Ref 3) with a strict single job—never assume the AI guesses which photo supplies what.' },
  { role: 'Facial Identity Reference', rule: 'Use a clean, evenly lit front or 3/4 portrait with unobstructed eyes. State: "Preserve ONLY the subject’s facial features and skin tone from Ref 1."' },
  { role: 'Wardrobe Reference', rule: 'Flat-lay or mannequin garment photos prevent face blending! If another person wears the garment, explicitly exclude their face and hair.' },
  { role: 'Hairstyle Reference', rule: 'Specify hair texture, part, and length transferred from the hair photo while preserving the face from Ref 1.' },
  { role: 'Environment Reference', rule: 'State: "Place the character inside the exact café room from Ref 3; keep furniture, walls, and window layout unchanged."' },
  { role: 'Pose Reference', rule: 'State: "Match ONLY the standing posture and hand placement from Ref 2—do not copy Ref 2’s outfit or identity."' },
  { role: 'Composition Reference', rule: 'Borrow subject scale and negative-space framing without copying the reference’s colors or objects.' },
  { role: 'Lighting Reference', rule: 'Borrow shadow direction and color warmth (e.g., golden side rim light) while keeping your own scene props.' },
  { role: 'Style Reference', rule: 'Use for texture/medium (35mm film grain, gouache brushstroke) while keeping your subject’s real identity intact.' },
];

interface ReferenceImagesChapterProps {
  matchAnswers: Record<string, Record<string, string>>;
  onSelectMatch: (exerciseId: string, elementId: string, refLabel: string) => void;
}

export function ReferenceImagesChapter({
  matchAnswers,
  onSelectMatch,
}: ReferenceImagesChapterProps) {
  return (
    <div className="space-y-10">
      {/* Intro & Example Labeling */}
      <section className="space-y-4 text-[15px] leading-relaxed text-[#433D46]">
        <p>
          Reference images are one of the strongest ways to control facial identity, garments, and environments—yet uploading three photos without clear labels causes <span className="highlight-pink">unwanted blending</span> (your character suddenly inherits the clothing model’s face or the hanger’s closet background!).
        </p>

        <div className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 space-y-2.5">
          <h2 className="font-hand text-2xl font-bold text-[#B8487D]">
            How to Label Multi-Reference Instructions Cleanly
          </h2>
          <div className="space-y-1.5 text-sm text-[#3A3138]">
            <p><strong>Reference Image 1:</strong> Preserve the character’s facial features, eye shape, and skin tone ONLY.</p>
            <p><strong>Reference Image 2:</strong> Use the tailored blush linen blazer and cream trousers ONLY—ignore the model’s face and background in Ref 2.</p>
            <p><strong>Reference Image 3:</strong> Use the sunlit Parisian bakery café interior ONLY.</p>
          </div>
          <p className="text-xs text-[#6B5F66] pt-2 border-t border-[#EFE0E8]">
            <strong>Platform Reality Check:</strong> Reference-image support and syntax vary by platform and model version (for instance, dedicated Reference Slots in Flow/OpenArt/Dreamina vs. `--cref`/`--sref` in Midjourney vs. conversational image numbering in ChatGPT). Always verify how your chosen tool handles multiple uploads!
          </p>
        </div>
      </section>

      {/* 10 Reference Image Roles */}
      <section className="space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          The 10 Reference Image Specialties
        </h2>
        <div className="grid gap-3.5 sm:grid-cols-2">
          {REFERENCE_ROLES.map((r) => (
            <div key={r.role} className="rounded-lg border border-[#EAD2DF] bg-[#FFFDF8] p-4">
              <h3 className="font-hand text-2xl font-bold text-[#B8487D]">{r.role}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4A444C]">{r.rule}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Reference Matching Exercises */}
      <section className="space-y-5 border-t border-[#EAD2DF] pt-7">
        <div>
          <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
            Interactive Matching · Assign Each Reference Job
          </h2>
          <p className="mt-1 text-sm text-[#645960]">
            Select which uploaded reference image controls each visual element so nothing blends accidentally.
          </p>
        </div>

        <div className="space-y-6">
          {REFERENCE_EXERCISES.map((ex, idx) => {
            const currentMap = matchAnswers[ex.id] || {};
            const allAnswered = ex.elements.every((el) => Boolean(currentMap[el.id]));
            const allCorrect =
              allAnswered && ex.elements.every((el) => currentMap[el.id] === el.correctRef);

            return (
              <div
                key={ex.id}
                className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 space-y-4"
              >
                <div>
                  <h3 className="font-hand text-2xl font-bold text-[#B8487D]">
                    Scenario {idx + 1} · {ex.scenario}
                  </h3>
                  <p className="text-sm text-[#4A444C] mt-0.5">{ex.goal}</p>
                </div>

                {/* Uploaded Reference List */}
                <div className="grid gap-2 sm:grid-cols-3">
                  {ex.references.map((ref) => (
                    <div
                      key={ref.label}
                      className="rounded-lg border border-[#EAD5E0] bg-[#FAF2F6] p-3 text-xs"
                    >
                      <span className="font-bold text-[#5B2542]">{ref.label}:</span>{' '}
                      <span className="text-[#4A444C]">{ref.description}</span>
                    </div>
                  ))}
                </div>

                {/* Element Assignment Selectors */}
                <div className="space-y-2.5">
                  {ex.elements.map((el) => {
                    const selected = currentMap[el.id] || '';
                    const correct = selected === el.correctRef;
                    return (
                      <div
                        key={el.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#EFE0E8] bg-white px-4 py-2.5"
                      >
                        <span className="text-sm font-medium text-[#3A3138]">{el.label}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {ex.references.map((r) => {
                            const active = selected === r.label;
                            return (
                              <button
                                key={r.label}
                                type="button"
                                onClick={() => onSelectMatch(ex.id, el.id, r.label)}
                                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                  active
                                    ? correct
                                      ? 'border-[#5CA46D] bg-[#EDF7EF] text-[#22512D]'
                                      : 'border-[#D16B7A] bg-[#FCEBEC] text-[#7D222E]'
                                    : 'border-[#E5C5D5] bg-[#FFFDF8] text-[#555158] hover:bg-[#FCE4EC]'
                                }`}
                              >
                                {r.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {allAnswered && (
                  <div
                    className={`rounded-lg p-3.5 text-sm leading-relaxed ${
                      allCorrect
                        ? 'border border-[#B5DFBE] bg-[#EDF7EF] text-[#234F2C]'
                        : 'border border-[#EBC0C7] bg-[#FFF5F6] text-[#7D222E]'
                    }`}
                  >
                    <strong>{allCorrect ? 'Clean Separation! ' : 'Watch for Blending: '}</strong>
                    {ex.explanation}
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
