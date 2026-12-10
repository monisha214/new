import React from 'react';
import { PolaroidFrame } from '../PolaroidFrame';
import { AutoTextarea } from '../StationeryDecor';

const EDIT_TYPES = [
  { name: 'Creating a New Image', desc: 'Starting from blank space—every pixel is invented fresh from your prompt.' },
  { name: 'Editing an Existing Image', desc: 'Modifying a specific attribute inside an uploaded image while keeping everything else locked.' },
  { name: 'Replacing a Specific Element', desc: 'Swapping one prop or garment (e.g., handbag or sweater color) cleanly inside its exact boundary.' },
  { name: 'Preserving Original Composition', desc: 'Maintaining camera distance, subject pose, furniture placement, and eye direction identically.' },
  { name: 'Changing Visual Style Only', desc: 'Translating the exact scene geometry into a different medium (e.g., photo → gouache illustration) without moving objects.' },
  { name: 'Correcting a Generation Error', desc: 'Fixing a localized anatomical quirk (extra finger, warped coffee handle) without regenerating the entire face.' },
];

interface EditingChapterProps {
  drafts: {
    change: string;
    preserve: string;
    placement: string;
    restrictions: string;
  };
  onUpdateDrafts: (patch: Partial<EditingChapterProps['drafts']>) => void;
}

export function EditingChapter({ drafts, onUpdateDrafts }: EditingChapterProps) {
  const assembled = [
    drafts.change && `CHANGE: ${drafts.change}`,
    drafts.placement && `PLACEMENT: ${drafts.placement}`,
    drafts.preserve && `PRESERVE: ${drafts.preserve}`,
    drafts.restrictions && `RESTRICTIONS: ${drafts.restrictions}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="space-y-10">
      {/* Intro */}
      <section className="space-y-3 text-[15px] leading-relaxed text-[#433D46]">
        <p>
          The most common editing mistake is writing a prompt that sounds like you are generating a brand-new image. If you only write <em>“Give her an emerald silk blouse,”</em> the AI frequently re-rolls her nose, shifts her hair part, and invents a brand-new café.
        </p>
        <p>
          Master the <strong className="text-[#5B2542]">4-Part Surgical Edit Formula</strong>: <span className="highlight-pink">Change · Preserve · Placement · Restrictions</span>.
        </p>
      </section>

      {/* 6 Distinctions */}
      <section className="space-y-3">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          Know Which Workflow You Are Requesting
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EDIT_TYPES.map((item) => (
            <div key={item.name} className="rounded-lg border border-[#EAD2DF] bg-[#FFFDF8] p-4">
              <h3 className="font-hand text-2xl font-bold text-[#B8487D]">{item.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4A444C]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Before & After Preserved Composition Demonstration */}
      <section className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
            Before &amp; After Study · Changing Only the Blouse Color
          </h2>
          <p className="text-sm text-[#645960]">
            Notice that every unrelated element—her face, hair, arched window, plant, marble table, coffee cup, and camera framing—remains 100% intact.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <PolaroidFrame
            title="Before · Blush Silk Blouse"
            caption="Original composition: calm expression, arched café window on left, marble bistro table and coffee cup in front."
            diagramKind="edit-before"
            badgeText="Original Input"
          />
          <PolaroidFrame
            title="After · Emerald Silk Swap Only"
            caption="Successful targeted edit: blouse recolored to emerald green while face, hair, window, cup, and framing stayed identical."
            diagramKind="edit-after"
            badgeText="Successful Targeted Edit"
            tapeTone="lavender"
          />
        </div>

        <div className="rounded-lg border border-[#E5D9F2] bg-[#F8F4FC] p-4 text-sm space-y-1.5 text-[#3E354C]">
          <p><strong>CHANGE:</strong> Recolor only her blush-pink silk blouse to deep emerald green silk with matching natural drape.</p>
          <p><strong>PLACEMENT:</strong> Apply the color change strictly within the silhouette of her blouse above the marble table edge.</p>
          <p><strong>PRESERVE:</strong> Keep her exact face, warm brown skin tone, middle-part black hair, smile, arched café window, plant, ceramic cup, and camera framing unchanged.</p>
          <p><strong>RESTRICTIONS:</strong> Do not alter her facial expression, hair length, table props, lighting warmth, or background geometry.</p>
        </div>
      </section>

      {/* Student 4-Part Edit Worksheet */}
      <section className="rounded-xl border border-[#D4AF77]/70 bg-[#FFFDF6] p-5 sm:p-6 space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#5B4322]">
          Practice Worksheet · Draft Your Own 4-Part Edit Instruction
        </h2>
        <p className="text-sm text-[#574C46]">
          Imagine you want to replace a coffee cup on a desk with a gold-trimmed pink composition notebook. Fill in all four blocks below cleanly.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-pencil text-base text-[#B8487D] mb-1">
              1. Change (What should be modified?)
            </label>
            <AutoTextarea
              value={drafts.change}
              onChange={(e) => onUpdateDrafts({ change: e.target.value })}
              placeholder="Replace only the ceramic coffee cup with a closed pink marbled composition notebook..."
            />
          </div>
          <div>
            <label className="block font-pencil text-base text-[#B8487D] mb-1">
              2. Placement (Exact spot in the frame?)
            </label>
            <AutoTextarea
              value={drafts.placement}
              onChange={(e) => onUpdateDrafts({ placement: e.target.value })}
              placeholder="Placed flat on the right corner of the marble table where the cup sat..."
            />
          </div>
          <div>
            <label className="block font-pencil text-base text-[#B8487D] mb-1">
              3. Preserve (What must stay untouched?)
            </label>
            <AutoTextarea
              value={drafts.preserve}
              onChange={(e) => onUpdateDrafts({ preserve: e.target.value })}
              placeholder="Keep her exact face, outfit, left hand resting position, daylight, and café room unchanged..."
            />
          </div>
          <div>
            <label className="block font-pencil text-base text-[#B8487D] mb-1">
              4. Restrictions (What must NOT happen?)
            </label>
            <AutoTextarea
              value={drafts.restrictions}
              onChange={(e) => onUpdateDrafts({ restrictions: e.target.value })}
              placeholder="Do not change her face, add extra hands, or alter the window lighting..."
            />
          </div>
        </div>

        {assembled && (
          <div className="rounded-lg border border-[#E5C5D5] bg-white p-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8C6E7C]">
              Your Assembled Edit Structure (Review Before Using)
            </span>
            <pre className="mt-2 whitespace-pre-wrap font-body text-sm leading-relaxed text-[#3A3138]">
              {assembled}
            </pre>
          </div>
        )}
      </section>
    </div>
  );
}
