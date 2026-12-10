import React, { useState } from 'react';
import { PROGRESSIVE_STAGES } from '../../data/curriculumCore';
import { PolaroidFrame } from '../PolaroidFrame';

const IMAGE_BLUEPRINT_STEPS = [
  {
    step: '01. Turn an Idea Into Visual Facts',
    detail: 'Translate an abstract thought ("boss babe brunch") into tangible objects: marble café table, ivory linen blazer, ceramic cup, morning window sunlight.',
  },
  {
    step: '02. Establish the Main Subject & Count',
    detail: 'Open cleanly with who or what leads the image and exact count ("One solo adult woman" or "One faceted crystal perfume bottle").',
  },
  {
    step: '03. Describe Character Appearances',
    detail: 'Use observable geometry (face shape, undertone, eye shape, brow arch, hair texture & length) so characters stay recognizable.',
  },
  {
    step: '04. Define Subject Positioning',
    detail: 'Anchor foreground vs. background and left/center/right placement so props and people do not overlap awkwardly.',
  },
  {
    step: '05. Establish Environmental Details',
    detail: 'Name 2–3 real surfaces and architectural features (limestone wall, oak parquet floor, arched window) instead of vague "nice aesthetic room".',
  },
  {
    step: '06. Choose Camera Framing',
    detail: 'Pick your exact crop distance (Close-up from collarbones, Cowboy shot from mid-thigh, or Full-body with visible shoes and pavement).',
  },
  {
    step: '07. Select Lighting & Visual Aesthetic',
    detail: 'Pair one directional light source with one cohesive photographic medium (50mm natural daylight editorial vs. 35mm vintage analog film).',
  },
  {
    step: '08. Communicate Realistic Proportions',
    detail: 'Mention natural posture, relaxed shoulder width, and normal hand placement rather than extreme distorted perspectives unless intended.',
  },
  {
    step: '09. Prevent Unnecessary Additions',
    detail: 'Add concise boundaries ("quiet empty background, no extra bystanders, no cluttered table props").',
  },
  {
    step: '10. Specify What Remains Unchanged',
    detail: 'Crucial when iterating from an existing concept or reference image: clearly lock identity, backdrop, or framing.',
  },
  {
    step: '11. Select Appropriate Aspect Ratio',
    detail: 'Match frame geometry to the subject: 3:4 or 4:5 for standing fashion & social portraits; 16:9 for wide architectural environments; 1:1 for centered product squares.',
  },
];

const ASPECT_RATIOS = [
  { ratio: '1:1', name: 'Square', bestFor: 'Centered product shots, avatar headshots, clean symmetrical flat-lays.' },
  { ratio: '4:5 / 3:4', name: 'Vertical Editorial', bestFor: 'Full-body outfits, social feed portraits, perfume & beauty campaigns.' },
  { ratio: '9:16', name: 'Full Vertical Story', bestFor: 'Phone wallpapers, vertical creator reels, tall standing street-style.' },
  { ratio: '16:9', name: 'Widescreen Cinema', bestFor: 'Wide interior establishing scenes, two-person dialogue frames, video storyboards.' },
];

export function ImagePromptingChapter() {
  const [selectedStage, setSelectedStage] = useState<number>(1);
  const current =
    PROGRESSIVE_STAGES.find((s) => s.stageNumber === selectedStage) || PROGRESSIVE_STAGES[0];

  return (
    <div className="space-y-10">
      {/* Intro */}
      <section className="space-y-3 text-[15px] leading-relaxed text-[#433D46]">
        <p>
          Great image prompts are built layer by layer—not dumped as random keywords. Use the 11-step blueprint below as your mental assembly line, then walk through the <strong className="text-[#5B2542]">4-Stage Progressive Exercise</strong> to watch one tiny idea evolve into a finished luxury campaign prompt.
        </p>
      </section>

      {/* 4-Stage Progressive Learning Exercise */}
      <section className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
              Progressive Evolution · From Idea to Final Prompt
            </h2>
            <p className="text-xs text-[#6D6068]">
              Click through Stages 1 to 4 to inspect what changed, why it matters, and how the visual result sharpens.
            </p>
          </div>
        </div>

        {/* Stage Selector Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PROGRESSIVE_STAGES.map((stage) => {
            const active = stage.stageNumber === selectedStage;
            return (
              <button
                key={stage.stageNumber}
                type="button"
                onClick={() => setSelectedStage(stage.stageNumber)}
                className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  active
                    ? 'border-[#D85B91] bg-[#FCE4EC] text-[#5B2542]'
                    : 'border-[#EAD2DF] bg-white text-[#555158] hover:bg-[#FAF2F6]'
                }`}
              >
                <span className="block text-[11px] font-semibold uppercase tracking-wider opacity-80">
                  Stage {stage.stageNumber}
                </span>
                <span className="block text-xs font-bold mt-0.5 truncate">
                  {stage.title.split('—')[1]?.trim() || stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Stage Content Split */}
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <PolaroidFrame
              title={current.title}
              caption={
                current.photoSrc
                  ? 'Final Stage 4 studio photograph matching the complete refined prompt.'
                  : `Blueprint sketch illustrating the detail level of Stage ${current.stageNumber}.`
              }
              photoSrc={current.photoSrc}
              photoAlt="Luxury crystal perfume bottle on pale pink travertine stone beside a silk ribbon"
              diagramKind={current.visualKind}
              badgeText={current.photoSrc ? 'Final Studio Photo' : `Stage ${current.stageNumber} Study`}
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-lg border border-[#E8C5D6] bg-[#FAF2F6] p-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B8487D]">
                Prompt Written at Stage {current.stageNumber}
              </span>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#3A3138] font-medium">
                “{current.promptText}”
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-hand text-2xl font-bold text-[#3A3138]">
                What Changed Here?
              </h3>
              <ul className="space-y-1.5 text-sm text-[#4A444C] list-disc pl-5">
                {current.whatChanged.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#E5D9F2] bg-[#F8F4FC] p-4 text-sm text-[#3E354C]">
              <strong>Why it matters:</strong> {current.whyItMatters}
            </div>
          </div>
        </div>
      </section>

      {/* Warning on Conflicting or Unnecessary Details */}
      <section className="rounded-xl border border-[#EED3A8] bg-[#FDF6E9] p-5 text-sm text-[#5B4322]">
        <h3 className="font-hand text-2xl font-bold text-[#4B3619] mb-1">
          Instructor Caution · When More Detail Hurts Your Prompt
        </h3>
        <p className="leading-relaxed">
          Adding unnecessary or conflicting details—such as demanding “macro eyelash detail” inside a “wide 24mm café shot,” or asking for both “harsh midday sunlight” and “moody low-key candle glow”—forces the model to compromise and blur your image. Every sentence must agree with your chosen camera distance and lighting!
        </p>
      </section>

      {/* 11-Step Image Prompting Checklist */}
      <section className="space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          The 11-Step Image Prompt Construction Blueprint
        </h2>
        <div className="grid gap-3.5 sm:grid-cols-2">
          {IMAGE_BLUEPRINT_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-lg border border-[#EAD2DF] bg-[#FFFDF8] p-4"
            >
              <h3 className="font-hand text-2xl font-bold text-[#B8487D]">{item.step}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4A444C]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Aspect Ratio Reference */}
      <section className="space-y-3 border-t border-[#EAD2DF] pt-6">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          Aspect Ratio Guide
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ASPECT_RATIOS.map((ar) => (
            <div key={ar.ratio} className="rounded-lg border border-[#E5C5D5] bg-[#FFFDF8] p-3.5">
              <p className="font-hand text-2xl font-bold text-[#B8487D] tabular-nums">{ar.ratio}</p>
              <p className="text-xs font-semibold text-[#3A3138]">{ar.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#645960]">{ar.bestFor}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
