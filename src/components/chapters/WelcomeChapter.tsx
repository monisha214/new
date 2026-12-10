import React, { useState } from 'react';
import { Bookmark, Check, Heart } from 'lucide-react';
import { CHAPTERS } from '../../data/chaptersMeta';
import { ChapterId, NotebookState, WelcomeAssessment } from '../../types/notebook';
import { AutoTextarea } from '../StationeryDecor';

interface WelcomeChapterProps {
  state: NotebookState;
  onUpdateAssessment: (patch: Partial<WelcomeAssessment>) => void;
  onSelectChapter: (id: ChapterId) => void;
}

export function WelcomeChapter({
  state,
  onUpdateAssessment,
  onSelectChapter,
}: WelcomeChapterProps) {
  const [savedBanner, setSavedBanner] = useState(false);
  const a = state.welcomeAssessment;

  const handleSaveAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateAssessment({ savedAt: new Date().toISOString() });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2600);
  };

  return (
    <div className="space-y-10">
      {/* Handwritten Welcome Letter */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-hand text-3xl font-bold text-[#B8487D]">
            Dear {state.cover.studentName.trim() ? state.cover.studentName.trim() : 'Creative'}, Welcome to Class ♡
          </h2>
          <span className="font-pencil text-sm text-[#7C6872]">
            Pretty Penmanship. Powerful Prompts.
          </span>
        </div>

        <div className="space-y-3.5 text-[15px] leading-[32px] text-[#3E3842]">
          <p>
            Artificial intelligence is remarkably capable, yet it cannot read your mind or automatically picture every subtle detail living in your imagination. When you type vague words like <span className="highlight-pink">“a pretty woman in a cute café”</span>, the model fills in dozens of blank spaces on its own—camera distance, lighting direction, facial bone structure, fabric texture, and background clutter.
          </p>
          <p>
            This composition notebook exists to teach you how to <span className="pencil-underline font-medium">translate your creative vision into clear, intentional words</span> so you stop burning generation credits on guesswork.
          </p>
          <p>
            One important rule before we begin: <strong className="font-semibold text-[#5B2542]">longer prompts are not automatically better prompts.</strong> Stuffing twelve sentences of repetitive praise words confuses models just as easily as writing too little. Detailed, well-organized prompts give you far stronger creative control—while still respecting the reality that no prompt guarantees perfection on every single seed.
          </p>
        </div>

        {/* 7 Pillars of Successful Prompting */}
        <div className="mt-5 rounded-lg border border-[#EBCAD9] bg-[#FFFDF9] p-5">
          <h3 className="font-hand text-2xl font-bold text-[#3A3138] mb-3">
            The 7 Habits of Intentional Prompters ☆
          </h3>
          <ol className="grid gap-2.5 sm:grid-cols-2 text-sm text-[#4A444D]">
            {[
              '1. Understand clearly what you actually want to see before typing.',
              '2. Describe observable visual facts instead of vague opinions.',
              '3. Organize instructions logically (Format → Subject → Setting → Light).',
              '4. Spot ambiguous phrasing that causes models to guess.',
              '5. Respect model strengths, aspect ratios, and real limitations.',
              '6. Review outputs calmly like an art director.',
              '7. Make targeted, surgical corrections instead of rewriting wildly.',
            ].map((habit) => (
              <li key={habit} className="leading-relaxed">
                {habit}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Clickable Table of Contents */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EAD2DF] pb-2">
          <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
            Table of Contents
          </h2>
          <span className="text-xs text-[#7C6872]">
            Click any chapter title to turn directly to that page
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {CHAPTERS.map((chap) => {
            const done = state.completedChapters[chap.id];
            const bookmarked = state.bookmarks.includes(chap.id);
            const favorited = state.favorites.includes(chap.id);
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => {
                  onSelectChapter(chap.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group flex items-start justify-between gap-3 rounded-lg border border-[#EAD5E0] bg-[#FFFDF8] p-3.5 text-left transition-colors hover:border-[#D85B91] hover:bg-[#FCE4EC]/35"
              >
                <div>
                  <p className="text-sm font-semibold text-[#3A3138] group-hover:text-[#B8487D]">
                    {chap.tabNumber}. {chap.fullTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-[#766870]">{chap.subtitle}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 pt-0.5 text-xs">
                  {bookmarked && <Bookmark className="h-3.5 w-3.5 fill-[#D4AF77] text-[#9A7139]" />}
                  {favorited && <Heart className="h-3.5 w-3.5 fill-[#D85B91] text-[#D85B91]" />}
                  {done && (
                    <span className="font-semibold text-[#2E7D44]" title="Completed">
                      ✓
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Beginner Self-Assessment Form */}
      <section className="rounded-xl border border-[#E5C5D5] bg-[#FFFDF9] p-5 sm:p-7">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          Student Intake · Know Your Starting Point
        </h2>
        <p className="mt-1 text-sm text-[#675C63]">
          Your answers are saved automatically inside your notebook so you can reflect on your growth at graduation.
        </p>

        <form onSubmit={handleSaveAssessment} className="mt-5 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block font-pencil text-base text-[#555158] mb-1.5">
                1. What type of AI content do you create?
              </label>
              <input
                type="text"
                value={a.contentType}
                onChange={(e) => onUpdateAssessment({ contentType: e.target.value })}
                placeholder="e.g., AI influencer lookbooks, product campaigns, short reels"
                className="w-full rounded-md border border-[#E5C5D5] bg-white px-3.5 py-2.5 text-sm text-[#3A3138] focus:border-[#D85B91] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-pencil text-base text-[#555158] mb-1.5">
                2. Which AI platforms do you currently use?
              </label>
              <input
                type="text"
                value={a.platforms}
                onChange={(e) => onUpdateAssessment({ platforms: e.target.value })}
                placeholder="e.g., Google Flow, Midjourney, ChatGPT, Kling, OpenArt"
                className="w-full rounded-md border border-[#E5C5D5] bg-white px-3.5 py-2.5 text-sm text-[#3A3138] focus:border-[#D85B91] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="block font-pencil text-base text-[#555158] mb-2">
              3. What is your experience level?
            </span>
            <div className="flex flex-wrap gap-2.5">
              {(['Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onUpdateAssessment({ experienceLevel: lvl })}
                  className={`rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
                    a.experienceLevel === lvl
                      ? 'border-[#D85B91] bg-[#FCE4EC] text-[#6D2B4C] font-semibold'
                      : 'border-[#E5C5D5] bg-white text-[#555158] hover:bg-[#FAF2F6]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-pencil text-base text-[#555158] mb-1.5">
              4. What is your biggest prompting struggle right now?
            </label>
            <AutoTextarea
              value={a.biggestStruggle}
              onChange={(e) => onUpdateAssessment({ biggestStruggle: e.target.value })}
              placeholder="e.g., My character's face keeps drifting, or my full-body photos keep getting cropped..."
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block font-pencil text-base text-[#555158] mb-1.5">
                5. What do you want to learn most?
              </label>
              <AutoTextarea
                value={a.learningGoal}
                onChange={(e) => onUpdateAssessment({ learningGoal: e.target.value })}
                placeholder="e.g., Writing clear edits without ruining the background..."
              />
            </div>

            <div>
              <label className="block font-pencil text-base text-[#555158] mb-1.5">
                6. What would successful AI-generated content look like to you?
              </label>
              <AutoTextarea
                value={a.successVision}
                onChange={(e) => onUpdateAssessment({ successVision: e.target.value })}
                placeholder="e.g., Cohesive brand imagery in 1–2 tries instead of wasting 15 attempts..."
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D85B91] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C2477C]"
            >
              Save My Assessment
            </button>
            {savedBanner && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2E7D44]">
                <Check className="h-4 w-4" />
                Saved locally in your notebook!
              </span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
