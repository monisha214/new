import React from 'react';
import { STUDIO_PHOTOS } from '../../data/assets';
import { CONSISTENCY_DRILLS } from '../../data/curriculumAdvanced';
import { PolaroidFrame } from '../PolaroidFrame';

const CONSISTENCY_PILLARS = [
  '1. Write a Permanent Character Bible: Lock age, face shape, skin undertone, eye shape, brow arch, and hair texture/length in one reusable block.',
  '2. Separate Permanent Traits From Temporary Wardrobe: Never mix tattoos or eye color into the same sentence as a temporary jacket.',
  '3. Lock Hair Part & Body Landmarks: Specify "center-parted waist-length black body-wave hair" instead of just "long black hair".',
  '4. Pin Tattoos & Birthmarks to Exact Coordinates: Give size, motif, and left/right anatomical side (e.g., "2cm fine-line rose on inner left wrist").',
  '5. Maintain Consistent Proportions & Lens Range: Use consistent 35mm–50mm framing and state neutral height/build descriptors.',
  '6. Anchor Signature Accessories: Repeat recurring jewelry ("small 18k gold huggie hoops") when it belongs to her everyday look.',
  '7. Protect Multi-Character Separation: Assign strict Left / Right viewer-side positions and contrasting wardrobe palettes.',
  '8. Prevent Unintended Character Switching: Never use shared plurals ("they wear pink and white")—bind every trait to its specific character name.',
];

interface CharacterConsistencyChapterProps {
  driftFound: Record<string, string[]>;
  onToggleDrift: (drillId: string, traitId: string) => void;
}

export function CharacterConsistencyChapter({
  driftFound,
  onToggleDrift,
}: CharacterConsistencyChapterProps) {
  return (
    <div className="space-y-10">
      {/* Intro & Honest Expectation Note */}
      <section className="space-y-3 text-[15px] leading-relaxed text-[#433D46]">
        <p>
          Keeping a recurring character recognizable across multiple scenes requires separating <span className="highlight-pink">who she permanently is</span> from <span className="highlight-lavender">what she happens to wear today</span>.
        </p>
        <p className="text-sm text-[#5E5259]">
          <strong>Honest Classroom Reality:</strong> Clear Character Bibles and reference photos dramatically reduce facial and wardrobe drift—yet text prompting alone cannot guarantee 100% pixel-identical faces across every angle or platform seed. Combine sharp prompts with clean reference-image locks or consistency tools whenever continuity is critical.
        </p>
      </section>

      {/* Visual Reference Study: Same Adult Character Across 3 Scenes */}
      <section className="space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          Character Study · Maya Across Three Settings
        </h2>
        <div className="grid gap-5 sm:grid-cols-3">
          <PolaroidFrame
            title="Look 1 · Close-Up"
            caption="Permanent identity traits clear: oval face, almond eyes, middle-part black body-wave hair, subtle gold necklace."
            photoSrc={STUDIO_PHOTOS.closeUpPortrait}
            photoAlt="Close-up portrait of Maya in blush cashmere sweater"
            badgeText="Identity Anchor"
          />
          <PolaroidFrame
            title="Look 2 · Full-Body"
            caption="Same character in full-length tailored blush blazer & cream trousers—temporary outfit changes while face & hair stay consistent."
            photoSrc={STUDIO_PHOTOS.fullBodyStanding}
            photoAlt="Full-body portrait of Maya outside Parisian café"
            badgeText="Full Proportions"
          />
          <PolaroidFrame
            title="Look 3 · Golden Hour"
            caption="Seated bistro scene in blush silk blouse—lighting shifts to sunset rim glow while facial geometry & hair part hold steady."
            photoSrc={STUDIO_PHOTOS.goldenHourMedium}
            photoAlt="Medium golden-hour shot of Maya at bistro table"
            badgeText="Lighting Shift"
          />
        </div>
      </section>

      {/* 8 Consistency Pillars */}
      <section className="space-y-3">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          The Character Consistency Playbook
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {CONSISTENCY_PILLARS.map((pillar) => (
            <div
              key={pillar}
              className="rounded-lg border border-[#EAD2DF] bg-[#FFFDF8] p-3.5 text-sm leading-relaxed text-[#453F48]"
            >
              {pillar}
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Spot the Unexpected Drift Drill */}
      <section className="space-y-5 border-t border-[#EAD2DF] pt-7">
        <div>
          <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
            Interactive Inspection · Spot What Changed Unexpectedly
          </h2>
          <p className="mt-1 text-sm text-[#645960]">
            Select the items below that represent unintended consistency drift (not intentional wardrobe changes).
          </p>
        </div>

        <div className="space-y-6">
          {CONSISTENCY_DRILLS.map((drill) => {
            const selectedIds = driftFound[drill.id] || [];
            const driftedCount = drill.driftedTraits.filter((t) => t.isDrifted).length;
            const foundAllDrifts =
              drill.driftedTraits
                .filter((t) => t.isDrifted)
                .every((t) => selectedIds.includes(t.id)) &&
              selectedIds.every((id) => drill.driftedTraits.find((t) => t.id === id)?.isDrifted);

            return (
              <div
                key={drill.id}
                className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 space-y-4"
              >
                <h3 className="font-hand text-2xl font-bold text-[#B8487D]">{drill.title}</h3>
                <p className="rounded-md bg-[#FAF2F6] p-3.5 text-xs leading-relaxed text-[#453F48] border border-[#EED9E3]">
                  <strong>Character Bible &amp; Target:</strong> {drill.referenceSummary}
                </p>

                <div className="space-y-2">
                  {drill.driftedTraits.map((trait) => {
                    const checked = selectedIds.includes(trait.id);
                    return (
                      <button
                        key={trait.id}
                        type="button"
                        onClick={() => onToggleDrift(drill.id, trait.id)}
                        className={`flex w-full items-start justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                          checked
                            ? trait.isDrifted
                              ? 'border-[#5CA46D] bg-[#EDF7EF] text-[#22512D]'
                              : 'border-[#D16B7A] bg-[#FCEBEC] text-[#7D222E]'
                            : 'border-[#EAD2DF] bg-white text-[#3A3138] hover:bg-[#FAF2F6]'
                        }`}
                      >
                        <div>
                          <span className="font-medium">{trait.label}</span>
                          {checked && (
                            <p className="mt-1 text-xs opacity-90">{trait.detail}</p>
                          )}
                        </div>
                        <span className="text-xs font-semibold shrink-0">
                          {checked
                            ? trait.isDrifted
                              ? 'Drift Confirmed'
                              : 'Intentional Change'
                            : 'Inspect'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {foundAllDrifts && (
                  <div className="rounded-lg border border-[#B5DFBE] bg-[#EDF7EF] p-3.5 text-sm text-[#234F2C]">
                    <strong>All {driftedCount} unexpected drifts spotted!</strong> {drill.correctiveAdvice}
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
