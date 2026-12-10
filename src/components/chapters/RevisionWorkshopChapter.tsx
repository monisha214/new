import React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { REVISION_LESSONS } from '../../data/curriculumAdvanced';
import { AutoTextarea } from '../StationeryDecor';

interface RevisionWorkshopChapterProps {
  revealed: Record<string, boolean>;
  userNotes: Record<string, string>;
  onToggleReveal: (id: string) => void;
  onUpdateNote: (id: string, text: string) => void;
}

export function RevisionWorkshopChapter({
  revealed,
  userNotes,
  onToggleReveal,
  onUpdateNote,
}: RevisionWorkshopChapterProps) {
  return (
    <div className="space-y-8">
      <section className="space-y-3 text-[15px] leading-relaxed text-[#433D46]">
        <p>
          Think of this chapter as sitting beside your instructor with a red &amp; pink editing pencil. Read each flawed student prompt, spot what is vague, conflicting, or bloated in the note box first, and then reveal the <span className="highlight-pink">side-by-side markup</span> showing every word cut, added, or reordered.
        </p>
      </section>

      <div className="space-y-7">
        {REVISION_LESSONS.map((lesson, idx) => {
          const isOpen = Boolean(revealed[lesson.id]);
          return (
            <article
              key={lesson.id}
              className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 sm:p-6 space-y-4 shadow-sm"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFE0E8] pb-3">
                <div>
                  <span className="text-xs font-semibold text-[#B8487D]">
                    Workshop {idx + 1} · {lesson.skillFocus}
                  </span>
                  <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
                    {lesson.title}
                  </h2>
                </div>
              </div>

              {/* Original Student Draft */}
              <div className="rounded-lg border border-[#ECC4CA] bg-[#FFF8F9] p-4 relative">
                <span className="font-hand text-xl font-bold text-[#B83E53]">
                  Original Student Prompt:
                </span>
                <p className="mt-1 text-[15px] leading-relaxed text-[#4A363A]">
                  “{lesson.originalPrompt}”
                </p>
                <p className="mt-2 text-xs text-[#8D4B58] italic">
                  Pencil Hint: {lesson.errorHuntHint}
                </p>
              </div>

              {/* Student Error Hunt Before Reveal */}
              <div>
                <label className="block font-pencil text-base text-[#555158] mb-1">
                  Your Error Hunt (What would you cross out or clarify?):
                </label>
                <AutoTextarea
                  value={userNotes[lesson.id] || ''}
                  onChange={(e) => onUpdateNote(lesson.id, e.target.value)}
                  placeholder="List the contradictions, fluff words, or missing details you noticed..."
                />
              </div>

              <button
                type="button"
                onClick={() => onToggleReveal(lesson.id)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D85B91] bg-[#FCE4EC]/70 px-4 py-2 text-xs font-semibold text-[#6D2B4C] hover:bg-[#F8C8DC]"
              >
                {isOpen ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    <span>Hide Teacher Markup</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Teacher’s Red-Pencil Correction</span>
                  </>
                )}
              </button>

              {isOpen && (
                <div className="grid gap-4 lg:grid-cols-2 pt-2">
                  {/* Left: Crossed Out / Flagged Markup */}
                  <div className="rounded-lg border border-[#EBC0C7] bg-[#FFF5F6] p-4 space-y-2.5">
                    <span className="font-hand text-2xl font-bold text-[#B83E53]">
                      Crossed Out / Replaced ✕
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {lesson.removedWords.map((w) => (
                        <span
                          key={w}
                          className="rounded border border-[#E5A7B1] bg-white px-2 py-0.5 text-xs text-[#9E2E40] line-through decoration-2"
                        >
                          {w}
                        </span>
                      ))}
                    </div>
                    <p className="font-pencil text-sm text-[#7D222E] pt-1">
                      ↳ Added / Strengthened: {lesson.addedWords.join(' · ')}
                    </p>
                  </div>

                  {/* Right: Clean Revised Version + Margin Note */}
                  <div className="rounded-lg border border-[#B5DFBE] bg-[#F5FBF6] p-4 space-y-2.5">
                    <span className="font-hand text-2xl font-bold text-[#22512D]">
                      Clean Revised Prompt ✓
                    </span>
                    <p className="text-sm leading-relaxed text-[#22412A] font-medium">
                      “{lesson.revisedPrompt}”
                    </p>
                    <p className="border-t border-[#CBE6D1] pt-2 font-hand text-xl text-[#B8487D]">
                      Teacher Margin Note: {lesson.teacherNote}
                    </p>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
