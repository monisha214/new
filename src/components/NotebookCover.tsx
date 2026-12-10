import React from 'react';
import { CoverProfile } from '../types/notebook';
import { GoldPaperClip, PinkPencilIllustration, SatinRibbonBookmark } from './StationeryDecor';

interface NotebookCoverProps {
  profile: CoverProfile;
  onChangeProfile: (patch: Partial<CoverProfile>) => void;
  onOpenNotebook: () => void;
  completedCount: number;
  totalTrackable: number;
}

export function NotebookCover({
  profile,
  onChangeProfile,
  onOpenNotebook,
  completedCount,
  totalTrackable,
}: NotebookCoverProps) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 sm:py-12">
      <div className="relative flex w-full max-w-[920px] items-center justify-center">
        {/* Realistic Pink Composition Notebook */}
        <div className="relative flex w-full max-w-[660px] min-h-[620px] sm:min-h-[680px] rounded-r-2xl rounded-l-md marble-pink-cover overflow-visible transition-transform duration-300">
          {/* Woven Cloth Spine */}
          <div
            aria-hidden="true"
            className="notebook-spine w-10 sm:w-14 shrink-0 rounded-l-md relative flex flex-col items-center justify-between py-8"
          >
            <div className="w-full h-[1px] bg-white/25" />
            <span className="font-hand text-[15px] tracking-widest text-[#FFFDF5]/80 -rotate-90 whitespace-nowrap select-none">
              PRETTY &amp; PAID INC.
            </span>
            <div className="w-full h-[1px] bg-white/25" />
          </div>

          {/* Gold Paper Clip at Top Edge */}
          <div className="pointer-events-none absolute -top-5 right-14 sm:right-20 z-20 rotate-6">
            <GoldPaperClip className="h-16 w-8 sm:h-20 sm:w-10" />
          </div>

          {/* Satin Ribbon Bookmark Peeking from Bottom */}
          <div className="pointer-events-none absolute -bottom-12 right-20 sm:right-24 z-0">
            <SatinRibbonBookmark className="h-20 w-9" />
          </div>

          {/* Main Cover Face */}
          <div className="relative flex-1 flex flex-col items-center justify-between px-5 py-8 sm:px-10 sm:py-11">
            {/* Subtle corner paper stack */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-3 right-0 w-2 rounded-r bg-gradient-to-l from-[#FFFDF5]/90 to-[#EDE2E7]/60 shadow-inner"
            />

            {/* Top decorative note */}
            <div className="w-full flex items-center justify-between text-xs text-[#6B2D4E]/80 px-1">
              <span className="font-hand text-lg text-[#5B2542]">
                Interactive Prompt Classroom
              </span>
              {completedCount > 0 && (
                <span className="font-body text-xs font-medium text-[#5B2542] tabular-nums">
                  {completedCount} of {totalTrackable} lessons complete
                </span>
              )}
            </div>

            {/* Traditional Composition Notebook Identification Label */}
            <div className="relative my-4 w-full max-w-[460px] rounded-xl border-2 border-[#D4AF77]/80 bg-[#FFFDF7] px-6 py-7 sm:px-8 sm:py-8 shadow-[0_14px_30px_-14px_rgba(92,38,63,0.32)]">
              {/* Double inner frame line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-lg border border-[#E88BB5]/45"
              />

              {/* Washi tape corners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-8 h-4 w-16 -rotate-3 washi-tape"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 right-8 h-4 w-16 rotate-3 washi-tape-lavender"
              />

              <div className="relative text-center">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9A7139] uppercase">
                  Pretty &amp; Paid Inc.
                </p>
                <h1 className="mt-1 font-hand text-4xl sm:text-5xl font-bold tracking-tight text-[#3A3138] leading-none">
                  PROMPT COUTURE
                </h1>
                <p className="mt-2 font-pencil text-[17px] text-[#B8487D] italic">
                  The Art of Turning Your Vision Into Words
                </p>
                <p className="mt-1 text-xs font-medium text-[#6C6168]">
                  By Pretty &amp; Paid Inc. · Pretty Penmanship. Powerful Prompts.
                </p>
              </div>

              {/* Editable Cover Fields */}
              <div className="relative mt-6 space-y-3.5 text-left">
                <div className="flex items-baseline gap-2.5">
                  <label
                    htmlFor="cover-name"
                    className="font-pencil text-[16px] text-[#555158] shrink-0"
                  >
                    Name:
                  </label>
                  <input
                    id="cover-name"
                    type="text"
                    value={profile.studentName}
                    onChange={(e) => onChangeProfile({ studentName: e.target.value })}
                    placeholder="Write your name here..."
                    className="notebook-input w-full px-1.5 py-0.5 font-hand text-[23px] font-bold text-[#3A3138] placeholder:text-[#B8A8B0] placeholder:font-normal"
                  />
                </div>

                <div className="flex items-baseline gap-2.5">
                  <span className="font-pencil text-[16px] text-[#555158] shrink-0">
                    Class:
                  </span>
                  <span className="w-full border-b border-[#E8C5D6] px-1.5 py-0.5 font-hand text-[22px] text-[#5B2542]">
                    AI Prompt Mastery
                  </span>
                </div>

                <div className="flex items-baseline gap-2.5">
                  <label
                    htmlFor="cover-date"
                    className="font-pencil text-[16px] text-[#555158] shrink-0"
                  >
                    Start Date:
                  </label>
                  <input
                    id="cover-date"
                    type="date"
                    value={profile.startDate}
                    onChange={(e) => onChangeProfile({ startDate: e.target.value })}
                    className="notebook-input w-full px-1.5 py-0.5 font-pencil text-[16px] text-[#3A3138] tabular-nums"
                  />
                </div>

                <div className="flex items-baseline gap-2.5">
                  <label
                    htmlFor="cover-goal"
                    className="font-pencil text-[16px] text-[#555158] shrink-0"
                  >
                    Creative Goal:
                  </label>
                  <input
                    id="cover-goal"
                    type="text"
                    value={profile.creativeGoal}
                    onChange={(e) => onChangeProfile({ creativeGoal: e.target.value })}
                    placeholder="e.g., Consistent brand photos & calm video clips"
                    className="notebook-input w-full px-1.5 py-0.5 font-hand text-[21px] text-[#3A3138] placeholder:text-[#B8A8B0] placeholder:text-[17px]"
                  />
                </div>
              </div>
            </div>

            {/* Open Notebook CTA */}
            <div className="relative z-10 flex flex-col items-center gap-2 pt-2">
              <button
                type="button"
                onClick={onOpenNotebook}
                className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#D4AF77] bg-[#FFFDF7] px-8 py-3 font-hand text-[26px] font-bold text-[#B8487D] shadow-[0_8px_20px_-6px_rgba(122,48,84,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FCE4EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D85B91] whitespace-nowrap shrink-0"
              >
                <span>Open My Notebook ♡</span>
              </button>
              <p className="text-xs text-[#5B2542]/80 text-center max-w-sm">
                Learn to communicate your creative vision with clarity, confidence, and intention.
              </p>
            </div>
          </div>
        </div>

        {/* Pink Pencil Resting Beside the Notebook (Desktop) */}
        <div className="hidden lg:block ml-6 -rotate-6 select-none" aria-hidden="true">
          <PinkPencilIllustration className="h-[440px] w-14 drop-shadow-md" />
        </div>
      </div>
    </div>
  );
}
