import React, { useState } from 'react';
import { PLATFORM_GUIDES } from '../../data/curriculumAdvanced';

export function PlatformGuideChapter() {
  const [selectedId, setSelectedId] = useState<string>(PLATFORM_GUIDES[0].id);
  const current =
    PLATFORM_GUIDES.find((p) => p.id === selectedId) || PLATFORM_GUIDES[0];

  return (
    <div className="space-y-8">
      {/* Core Lesson: Platform vs Model */}
      <section className="space-y-3 text-[15px] leading-relaxed text-[#433D46]">
        <p>
          One of the biggest secrets in AI creation is understanding the difference between <strong className="text-[#5B2542]">the Platform</strong> (the website or app interface you open) and <strong className="text-[#5B2542]">the Underlying Model</strong> (the engine generating the pixels or motion).
        </p>
        <div className="rounded-xl border border-[#E5D9F2] bg-[#F8F4FC] p-4 text-sm text-[#3E354C]">
          <strong>Why Identical Prompts Produce Different Outputs:</strong> Some apps wrap multiple models behind one workspace (for example, switching between Veo vs. Imagen, or Flux vs. SDXL). Capabilities such as negative-prompt boxes, `--no` parameters, reference-image slot limits, and max clip durations depend on <em>the active model version</em> inside that platform.
        </div>
      </section>

      {/* Platform Selector Tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#EAD2DF] bg-[#FAF2F6] p-1.5">
        {PLATFORM_GUIDES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedId(p.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedId === p.id
                ? 'bg-white text-[#5B2542] font-bold shadow-sm'
                : 'text-[#5E545B] hover:text-[#3A3138]'
            }`}
          >
            {p.platformName}
          </button>
        ))}
      </div>

      {/* Selected Platform Deep-Dive */}
      <section className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 sm:p-6 space-y-5 shadow-sm">
        <div className="border-b border-[#EFE0E8] pb-3">
          <span className="text-xs font-semibold text-[#8C6E7C]">
            Platform Study Notes · Behavior varies by active model version
          </span>
          <h2 className="mt-1 font-hand text-3xl font-bold text-[#B8487D]">
            {current.platformName}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 text-sm leading-relaxed text-[#433D46]">
          <div className="rounded-lg bg-[#FAF2F6] p-4 border border-[#EED9E3]">
            <h3 className="font-semibold text-[#5B2542]">Underlying Models</h3>
            <p className="mt-1">{current.underlyingModels}</p>
          </div>
          <div className="rounded-lg bg-[#FFFDF9] p-4 border border-[#EAD2DF]">
            <h3 className="font-semibold text-[#5B2542]">Natural-Language Interpretation</h3>
            <p className="mt-1">{current.naturalLanguageStyle}</p>
          </div>
          <div className="rounded-lg bg-[#FFFDF9] p-4 border border-[#EAD2DF]">
            <h3 className="font-semibold text-[#5B2542]">Reference-Image &amp; Consistency Handling</h3>
            <p className="mt-1">{current.referenceHandling}</p>
          </div>
          <div className="rounded-lg bg-[#FFFDF9] p-4 border border-[#EAD2DF]">
            <h3 className="font-semibold text-[#5B2542]">Negative Prompt &amp; Restriction Support</h3>
            <p className="mt-1">{current.negativePrompts}</p>
          </div>
          <div className="rounded-lg bg-[#FFFDF9] p-4 border border-[#EAD2DF]">
            <h3 className="font-semibold text-[#5B2542]">Camera Movement &amp; Duration Limits</h3>
            <p className="mt-1">{current.cameraAndDuration}</p>
          </div>
          <div className="rounded-lg bg-[#FDF6E9] p-4 border border-[#EED3A8] text-[#5B4322]">
            <h3 className="font-semibold text-[#4B3619]">Instructor Takeaway &amp; Model-Version Caveat</h3>
            <p className="mt-1">{current.bestUseAndCaveat}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
