import React from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { VIDEO_SEQUENCE_EXERCISES } from '../../data/curriculumAdvanced';

const VIDEO_CONCEPTS = [
  { title: '1. Establishing the Starting Image', body: 'Image-to-video works best when your starting photograph already has the exact lighting, clothing, and framing you want. Never ask video motion to fix a broken still image.' },
  { title: '2. Beginning vs. End-of-Scene Positioning', body: 'Always state where the subject begins (e.g., standing facing the window) AND where they finish at second 5 (e.g., seated looking gently toward the lens).' },
  { title: '3. Character Movement & Direction', body: 'Specify direction cleanly ("walks forward toward the camera", "turns her head gently toward camera left") rather than vague "moves around".' },
  { title: '4. Action Sequencing (1–2 Beats Max)', body: 'A 5-second clip only supports 1 to 2 smooth physical actions. Packing walk + wave + sit + drink + spin into one prompt causes morphing and rushed robotic speed.' },
  { title: '5. Physical Interactions & Object Permanence', body: 'If she lifts a coffee cup or opens a gift box, describe the hand contact AND state that the marble table and props remain stationary in their places.' },
  { title: '6. Dialogue & Emotional Reactions', body: 'Pair spoken lines or subtle reactions with gentle facial pacing: natural eyebrow lift, relaxed mouth movement, and unhurried tempo.' },
  { title: '7. Natural Human Blinking & Eye Movement', body: 'Explicitly mention "natural subtle eye blinks" and realistic gaze shifts ("glances down at the notebook, then back up") to erase robotic doll stares.' },
  { title: '8. Camera Movement vs. Fixed Camera', body: 'Decide upfront: either request a crisp slow dolly/pan OR lock it completely ("fixed tripod camera, zero zoom, zero pan").' },
  { title: '9. Background Preservation & Scene Continuity', body: 'Remind the model that background tables, architecture, and daylight remain steady and unchanged while the subject moves.' },
  { title: '10. Breaking Complex Scenes Into Shots', body: 'Instead of one 10-second miracle clip where she enters, walks, turns, speaks, and grabs her bag, storyboard 2–3 focused 5-second shots and edit them together!' },
];

interface VideoPromptingChapterProps {
  sequenceAnswers: Record<string, string[]>;
  onUpdateSequence: (exerciseId: string, orderedSteps: string[]) => void;
}

export function VideoPromptingChapter({
  sequenceAnswers,
  onUpdateSequence,
}: VideoPromptingChapterProps) {
  const moveStep = (exerciseId: string, currentList: string[], index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= currentList.length) return;
    const copy = [...currentList];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    onUpdateSequence(exerciseId, copy);
  };

  return (
    <div className="space-y-10">
      {/* Core Distinction */}
      <section className="space-y-3 text-[15px] leading-relaxed text-[#433D46]">
        <p>
          An image prompt describes <span className="highlight-pink">what exists in a single frozen millisecond</span>. A video prompt describes <span className="highlight-lavender">how one moment changes over 4 to 8 seconds</span>. If you only copy an image prompt into a video generator, the camera drifts aimlessly or the character freezes like a statue.
        </p>
      </section>

      {/* Static Illustrated Timing Diagram (5-Second Action Architecture) */}
      <section className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
            Illustrated 5-Second Clip Timing Diagram
          </h2>
          <span className="text-xs text-[#7C6872]">Example: Walk Forward → Stop → Turn &amp; Speak</span>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          {[
            { sec: '0.0s – 1.0s', label: 'Start Frame Anchor', desc: 'Maya stands calmly 4 steps back on the stone walkway; fixed eye-level camera.' },
            { sec: '1.0s – 3.0s', label: 'Primary Movement Beat', desc: 'She walks smoothly forward 3 calm paces while coat fabric sways naturally.' },
            { sec: '3.0s – 4.2s', label: 'Pause & Gaze Shift', desc: 'She stops gently near the café awning, blinks naturally, and turns toward camera.' },
            { sec: '4.2s – 5.0s', label: 'Ending Position Lock', desc: 'Calm poised smile at rest; café storefront and tables stay steady behind her.' },
          ].map((beat) => (
            <div
              key={beat.sec}
              className="rounded-lg border border-[#E8C5D6] bg-[#FAF2F6] p-3.5 space-y-1"
            >
              <span className="text-xs font-bold text-[#B8487D] tabular-nums">{beat.sec}</span>
              <p className="font-hand text-xl font-bold text-[#3A3138] leading-tight">{beat.label}</p>
              <p className="text-xs leading-relaxed text-[#4F4852]">{beat.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-[#6B5F66]">
          <strong>Why Breaking Scenes Matters:</strong> Notice how each second holds only ONE gentle physical beat. Trying to cram walking, opening a door, ordering coffee, and sitting down into 5 seconds breaks human anatomy and background continuity.
        </p>
      </section>

      {/* 10 Video Prompting Pillars */}
      <section className="space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          Core Principles of Controlled Video Prompting
        </h2>
        <div className="grid gap-3.5 sm:grid-cols-2">
          {VIDEO_CONCEPTS.map((c) => (
            <div key={c.title} className="rounded-lg border border-[#EAD2DF] bg-[#FFFDF8] p-4">
              <h3 className="font-hand text-2xl font-bold text-[#B8487D]">{c.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4A444C]">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Action Sequencing Exercise */}
      <section className="space-y-5 border-t border-[#EAD2DF] pt-7">
        <div>
          <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
            Interactive Drill · Sequence the Video Beats
          </h2>
          <p className="mt-1 text-sm text-[#645960]">
            Use the Up/Down buttons to arrange each scrambled clip into chronological order: Starting Frame → Primary Motion → Reaction/Detail → Ending Position.
          </p>
        </div>

        <div className="space-y-6">
          {VIDEO_SEQUENCE_EXERCISES.map((ex, idx) => {
            const currentOrder = sequenceAnswers[ex.id] || ex.scrambledSteps;
            const isExactMatch = ex.correctOrder.every((step, i) => currentOrder[i] === step);

            return (
              <div
                key={ex.id}
                className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-hand text-2xl font-bold text-[#B8487D]">
                    Clip {idx + 1} · {ex.title}
                  </h3>
                  <span className="text-xs text-[#7C6872]">{ex.goal}</span>
                </div>

                <div className="space-y-2">
                  {currentOrder.map((step, stepIdx) => {
                    const rightPlace = step === ex.correctOrder[stepIdx];
                    return (
                      <div
                        key={step}
                        className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-sm ${
                          isExactMatch
                            ? 'border-[#86B892] bg-[#EDF7EF] text-[#22512D]'
                            : rightPlace
                            ? 'border-[#D9C7D2] bg-white text-[#3A3138]'
                            : 'border-[#EAD2DF] bg-white text-[#3A3138]'
                        }`}
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-bold text-[#B8487D] tabular-nums shrink-0">
                            {stepIdx + 1}.
                          </span>
                          <span>{step}</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={stepIdx === 0}
                            onClick={() => moveStep(ex.id, currentOrder, stepIdx, -1)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#E5C5D5] bg-[#FFFDF8] text-[#555158] hover:bg-[#FCE4EC] disabled:opacity-35"
                            aria-label={`Move step ${stepIdx + 1} up`}
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={stepIdx === currentOrder.length - 1}
                            onClick={() => moveStep(ex.id, currentOrder, stepIdx, 1)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#E5C5D5] bg-[#FFFDF8] text-[#555158] hover:bg-[#FCE4EC] disabled:opacity-35"
                            aria-label={`Move step ${stepIdx + 1} down`}
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {isExactMatch && (
                  <div className="rounded-lg border border-[#B5DFBE] bg-[#EDF7EF] p-3.5 text-sm text-[#234F2C]">
                    <strong>Smooth Continuity Achieved!</strong> {ex.explanation}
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
