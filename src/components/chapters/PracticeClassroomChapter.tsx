import React, { useState } from 'react';
import { CheckCircle2, Circle, Eye, EyeOff } from 'lucide-react';
import { PRACTICE_ASSIGNMENTS } from '../../data/curriculumAdvanced';
import { PracticeEntryState } from '../../types/notebook';
import { AutoTextarea } from '../StationeryDecor';

interface PracticeClassroomChapterProps {
  entries: Record<string, PracticeEntryState>;
  onUpdateEntry: (id: string, patch: Partial<PracticeEntryState>) => void;
}

const EMPTY_ENTRY: PracticeEntryState = {
  draft: '',
  revision: '',
  checklistDone: {},
  exampleRevealed: false,
  completed: false,
};

export function PracticeClassroomChapter({
  entries,
  onUpdateEntry,
}: PracticeClassroomChapterProps) {
  const [levelFilter, setLevelFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');

  const filtered = PRACTICE_ASSIGNMENTS.filter(
    (a) => levelFilter === 'All' || a.level === levelFilter
  );

  const completedCount = PRACTICE_ASSIGNMENTS.filter((a) => entries[a.id]?.completed).length;

  return (
    <div className="space-y-8">
      <section className="space-y-3 text-[15px] leading-relaxed text-[#433D46]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p>
            Time to pick up your pencil and write independently! Complete each assignment below on the lined worksheet before unlocking the instructor’s sample solution.
          </p>
          <span className="text-xs font-semibold text-[#5B2542] tabular-nums">
            {completedCount} of {PRACTICE_ASSIGNMENTS.length} assignments completed
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#EAD2DF] bg-[#FAF2F6] p-1.5">
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                levelFilter === lvl
                  ? 'bg-white text-[#5B2542] font-bold shadow-sm'
                  : 'text-[#5E545B] hover:text-[#3A3138]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </section>

      <div className="space-y-8">
        {filtered.map((task) => {
          const state = entries[task.id] || EMPTY_ENTRY;

          return (
            <article
              key={task.id}
              className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 sm:p-6 space-y-4 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EFE0E8] pb-3">
                <div>
                  <span className="text-xs font-semibold text-[#8C6E7C]">
                    {task.level} Level Assignment
                  </span>
                  <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
                    {task.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onUpdateEntry(task.id, { completed: !state.completed })}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    state.completed
                      ? 'border-[#86B892] bg-[#EDF7EF] text-[#22512D]'
                      : 'border-[#E5C5D5] bg-white text-[#555158] hover:bg-[#FCE4EC]'
                  }`}
                >
                  {state.completed ? (
                    <CheckCircle2 className="h-4 w-4 text-[#2E7D44]" />
                  ) : (
                    <Circle className="h-4 w-4 text-[#B8487D]" />
                  )}
                  <span>{state.completed ? 'Completed' : 'Mark Assignment Done'}</span>
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 text-sm">
                <div className="rounded-lg bg-[#FAF2F6] p-3.5 border border-[#EED9E3]">
                  <strong className="text-[#5B2542]">Creative Objective:</strong>
                  <p className="mt-1 text-[#453F48]">{task.objective}</p>
                </div>
                <div className="rounded-lg bg-[#F8F4FC] p-3.5 border border-[#E5D9F2]">
                  <strong className="text-[#45355B]">Target Result:</strong>
                  <p className="mt-1 text-[#453F48]">{task.targetResult}</p>
                </div>
              </div>

              {/* Independent Writing Draft */}
              <div>
                <label className="block font-pencil text-base text-[#B8487D] mb-1.5">
                  Your Independent Prompt Draft:
                </label>
                <AutoTextarea
                  value={state.draft}
                  onChange={(e) => onUpdateEntry(task.id, { draft: e.target.value })}
                  placeholder="Write your full prompt independently here before revealing the instructor example..."
                />
              </div>

              {/* Self-Assessment Checklist */}
              <div className="space-y-2">
                <p className="font-pencil text-base text-[#555158]">
                  Self-Assessment Checklist (Check your draft honestly):
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {task.selfCheckItems.map((item) => {
                    const checked = Boolean(state.checklistDone[item]);
                    return (
                      <label
                        key={item}
                        className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[#EFE0E8] bg-white px-3 py-2 text-xs text-[#453F48] hover:bg-[#FAF2F6]"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            onUpdateEntry(task.id, {
                              checklistDone: { ...state.checklistDone, [item]: !checked },
                            })
                          }
                          className="mt-0.5 h-4 w-4 accent-[#D85B91]"
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Expandable Instructor Example (Hidden Until Clicked) */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateEntry(task.id, { exampleRevealed: !state.exampleRevealed })
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF77] bg-[#FDF6E9] px-4 py-2 text-xs font-semibold text-[#5B4322] hover:bg-[#F7E8CC]"
                >
                  {state.exampleRevealed ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Hide Instructor Example</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>I’m Ready — Reveal Instructor Example &amp; Notes</span>
                    </>
                  )}
                </button>

                {state.exampleRevealed && (
                  <div className="mt-3 space-y-3 rounded-lg border border-[#E5D9F2] bg-[#F8F4FC] p-4 text-sm text-[#3E354C]">
                    <div>
                      <strong className="text-[#45355B]">Instructor Model Example:</strong>
                      <p className="mt-1 leading-relaxed">{task.instructorExample}</p>
                    </div>
                    <div className="border-t border-[#DFD2EE] pt-2.5 text-xs leading-relaxed">
                      <strong>Why This Works:</strong> {task.instructorExplanation}
                    </div>
                  </div>
                )}
              </div>

              {/* Revision Space */}
              <div>
                <label className="block font-pencil text-base text-[#555158] mb-1.5">
                  My Revised &amp; Strengthened Version:
                </label>
                <AutoTextarea
                  value={state.revision}
                  onChange={(e) => onUpdateEntry(task.id, { revision: e.target.value })}
                  placeholder="Refine your prompt after checking your work..."
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
