import React from 'react';
import { Award, CheckCircle2, Circle, Printer } from 'lucide-react';
import { CHAPTERS } from '../../data/chaptersMeta';
import { PRACTICE_ASSIGNMENTS } from '../../data/curriculumAdvanced';
import { ChapterId, NotebookState } from '../../types/notebook';

interface GraduationReportChapterProps {
  state: NotebookState;
  onUpdateName: (name: string) => void;
  onUpdateCertificateDate: (date: string) => void;
  onSelectChapter: (id: ChapterId) => void;
}

export function GraduationReportChapter({
  state,
  onUpdateName,
  onUpdateCertificateDate,
  onSelectChapter,
}: GraduationReportChapterProps) {
  const trackable = CHAPTERS.filter((c) => c.trackable);
  const completedLessons = trackable.filter((c) => state.completedChapters[c.id]).length;
  const practiceDone = PRACTICE_ASSIGNMENTS.filter(
    (p) => state.practiceAssignments[p.id]?.completed
  ).length;
  const progressPct = Math.round((completedLessons / trackable.length) * 100);

  return (
    <div className="space-y-12">
      {/* Personal Study Progress / School Report Card */}
      <section className="no-print rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 sm:p-7 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFE0E8] pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7139]">
              Pretty &amp; Paid Inc. · Academic Record
            </span>
            <h2 className="mt-1 font-hand text-3xl sm:text-4xl font-bold text-[#3A3138]">
              Student Progress Report Card
            </h2>
          </div>

          <div className="text-right">
            <p className="font-hand text-3xl font-bold text-[#B8487D] tabular-nums">
              {progressPct}% Complete
            </p>
            <p className="text-xs text-[#6B5F66] tabular-nums">
              {completedLessons} of {trackable.length} lessons · {practiceDone} of{' '}
              {PRACTICE_ASSIGNMENTS.length} practice tasks
            </p>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid gap-3 sm:grid-cols-3 text-sm">
          <div className="rounded-lg border border-[#EAD2DF] bg-[#FAF2F6] p-3.5">
            <span className="text-xs text-[#7C6872]">Final Exam Objective Score</span>
            <p className="mt-1 font-hand text-2xl font-bold text-[#3A3138] tabular-nums">
              {state.exam.scorePercent !== null ? `${state.exam.scorePercent}%` : 'Not yet taken'}
            </p>
          </div>
          <div className="rounded-lg border border-[#EAD2DF] bg-[#F8F4FC] p-3.5">
            <span className="text-xs text-[#7C6872]">Prompt Journal Entries</span>
            <p className="mt-1 font-hand text-2xl font-bold text-[#3A3138] tabular-nums">
              {state.journalEntries.length} logged
            </p>
          </div>
          <div className="rounded-lg border border-[#EAD2DF] bg-[#FDF6E9] p-3.5">
            <span className="text-xs text-[#7C6872]">Saved Bookmarks &amp; Favorites</span>
            <p className="mt-1 font-hand text-2xl font-bold text-[#3A3138] tabular-nums">
              {state.bookmarks.length} bookmarked · {state.favorites.length} favorited
            </p>
          </div>
        </div>

        {/* Report Card Checklist Table */}
        <div className="grid gap-2 sm:grid-cols-2">
          {trackable.map((ch) => {
            const done = Boolean(state.completedChapters[ch.id]);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter(ch.id)}
                className="flex items-center justify-between gap-3 rounded-lg border border-[#EFE0E8] bg-white px-3.5 py-2.5 text-left text-sm hover:border-[#D85B91]"
              >
                <span className="truncate text-[#3A3138]">
                  {ch.tabNumber}. {ch.tabLabel}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                    done ? 'text-[#22512D]' : 'text-[#8C6E7C]'
                  }`}
                >
                  {done ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#2E7D44]" />
                      <span>Completed</span>
                    </>
                  ) : (
                    <>
                      <Circle className="h-4 w-4" />
                      <span>Remaining</span>
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Printable Graduation Certificate */}
      <section className="space-y-4">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
              Certificate Personalization &amp; Print
            </h2>
            <p className="text-xs text-[#6B5F66]">
              Update your name or graduation date below, then print or save as PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D85B91] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#C2477C]"
          >
            <Printer className="h-4 w-4" />
            Print / Export Certificate PDF
          </button>
        </div>

        <div className="no-print grid gap-4 sm:grid-cols-2 max-w-xl">
          <div>
            <label className="block font-pencil text-sm text-[#555158] mb-1">
              Name on Certificate:
            </label>
            <input
              type="text"
              value={state.cover.studentName}
              onChange={(e) => onUpdateName(e.target.value)}
              placeholder="Enter your full name..."
              className="w-full rounded-md border border-[#E5C5D5] bg-white px-3 py-2 text-sm text-[#3A3138]"
            />
          </div>
          <div>
            <label className="block font-pencil text-sm text-[#555158] mb-1">
              Completion Date:
            </label>
            <input
              type="date"
              value={state.certificateDate}
              onChange={(e) => onUpdateCertificateDate(e.target.value)}
              className="w-full rounded-md border border-[#E5C5D5] bg-white px-3 py-2 text-sm text-[#3A3138] tabular-nums"
            />
          </div>
        </div>

        {/* Embossed Pink & Champagne-Gold Certificate Card */}
        <div className="relative rounded-2xl border-[3px] border-[#D4AF77] bg-[#FFFDF7] p-6 sm:p-12 shadow-[0_18px_40px_-16px_rgba(102,48,74,0.28)] text-center overflow-hidden">
          {/* Inner double ornamental gold & blush border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-xl border border-[#E88BB5]/70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-5 rounded-lg border border-[#D4AF77]/55"
          />

          <div className="relative mx-auto max-w-2xl space-y-6 py-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9A7139]">
                Pretty &amp; Paid Inc.
              </p>
              <h3 className="font-hand text-4xl sm:text-5xl font-bold text-[#B8487D]">
                Prompt Couture
              </h3>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#555158] pt-1">
                Certificate of Completion
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <p className="font-pencil text-lg text-[#6B5F66]">Presented to:</p>
              <p className="font-hand text-4xl sm:text-5xl font-bold text-[#3A3138] border-b-2 border-[#D4AF77]/70 pb-2 px-6 inline-block min-w-[260px]">
                {state.cover.studentName.trim() || 'Prompt Couture Student'}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#464049] max-w-xl mx-auto">
              For completing the <strong>Prompt Couture</strong> educational notebook and demonstrating foundational knowledge of intentional AI prompt writing, visual vocabulary, reference control, and structured editing.
            </p>

            {/* Footer Row with Date, Seal, and Signature */}
            <div className="pt-6 grid gap-6 sm:grid-cols-3 items-center">
              <div className="text-center">
                <p className="border-b border-[#D8C5CE] pb-1 font-pencil text-lg text-[#3A3138] tabular-nums">
                  {state.certificateDate}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-[#7C6872]">
                  Completion Date
                </p>
              </div>

              {/* Realistic Foil Certificate Seal */}
              <div className="flex flex-col items-center justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[#D4AF77] bg-gradient-to-br from-[#F7E3BA] via-[#E9C98E] to-[#C89C56] shadow-md">
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#FFF4DB]/80 text-[#5B4119]">
                    <Award className="h-6 w-6 mb-0.5" />
                    <span className="text-[8.5px] font-bold uppercase tracking-wider leading-tight">
                      Pretty &amp; Paid
                    </span>
                    <span className="text-[8px] font-semibold">Course Graduate</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <p className="border-b border-[#D8C5CE] pb-1 font-hand text-2xl text-[#B8487D]">
                  Pretty &amp; Paid Inc.
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-[#7C6872]">
                  Educational Curriculum
                </p>
              </div>
            </div>

            <p className="pt-4 text-[11px] text-[#7A6B73]">
              Notice: This is a certificate of course completion for the Prompt Couture self-study digital planner and is not an accredited academic degree or professional licensing qualification.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
