import React, { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Download,
  Heart,
  Menu,
  Printer,
  Search,
  Sparkles,
  StickyNote,
  X,
} from 'lucide-react';
import { CHAPTERS } from '../data/chaptersMeta';
import { ChapterId, NotebookState } from '../types/notebook';
import { AutoTextarea, GoldPaperClip, SatinRibbonBookmark } from './StationeryDecor';

interface NotebookShellProps {
  state: NotebookState;
  onSelectChapter: (id: ChapterId) => void;
  onCloseCover: () => void;
  onToggleComplete: (id: ChapterId) => void;
  onToggleBookmark: (id: ChapterId) => void;
  onToggleFavorite: (id: ChapterId) => void;
  onUpdateMarginNote: (id: ChapterId, note: string) => void;
  onOpenSearch: () => void;
  onOpenFlashcards: () => void;
  onOpenBackup: () => void;
  children: React.ReactNode;
}

export function NotebookShell({
  state,
  onSelectChapter,
  onCloseCover,
  onToggleComplete,
  onToggleBookmark,
  onToggleFavorite,
  onUpdateMarginNote,
  onOpenSearch,
  onOpenFlashcards,
  onOpenBackup,
  children,
}: NotebookShellProps) {
  const [mobileTabsOpen, setMobileTabsOpen] = useState(false);
  const [marginOpen, setMarginOpen] = useState(false);

  const activeMeta = CHAPTERS.find((c) => c.id === state.activeChapter) || CHAPTERS[0];
  const trackableChapters = CHAPTERS.filter((c) => c.trackable);
  const completedCount = trackableChapters.filter((c) => state.completedChapters[c.id]).length;
  const isCompleted = Boolean(state.completedChapters[state.activeChapter]);
  const isBookmarked = state.bookmarks.includes(state.activeChapter);
  const isFavorited = state.favorites.includes(state.activeChapter);
  const marginNoteValue = state.marginNotes[state.activeChapter] || '';

  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Top Bar (Strict 3-zone contract: Brand — Nav Links — Primary CTA) */}
      <header className="no-print sticky top-0 z-30 border-b border-[#E7CEDB] bg-[#FFFDF7]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-8 py-3">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={onCloseCover}
            className="font-hand text-2xl sm:text-3xl font-bold text-[#B8487D] hover:text-[#D85B91] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D85B91] rounded"
            title="Return to Notebook Cover"
          >
            Prompt Couture
          </button>

          {/* Zone 2: Concise Single-Line Study Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#555158]">
            <button
              type="button"
              onClick={() => onSelectChapter('welcome')}
              className="hover:text-[#D85B91] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contents
            </button>
            <button
              type="button"
              onClick={onOpenSearch}
              className="hover:text-[#D85B91] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Glossary
            </button>
            <button
              type="button"
              onClick={onOpenFlashcards}
              className="hover:text-[#D85B91] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Flashcards
            </button>
            <button
              type="button"
              onClick={() => onSelectChapter('journal')}
              className="hover:text-[#D85B91] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Journal
            </button>
            <button
              type="button"
              onClick={() => onSelectChapter('graduation')}
              className="hover:text-[#D85B91] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Report Card
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenBackup}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#D85B91] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#C2477C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D85B91]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Backup &amp; Restore</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileTabsOpen(true)}
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5C5D5] bg-[#FFFDF8] text-[#555158] hover:bg-[#FCE4EC]"
              aria-label="Open notebook chapter tabs"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Notebook Workspace */}
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 items-start justify-center px-2 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="relative flex w-full max-w-[1260px] items-stretch">
          {/* Physical Composition Notebook Container */}
          <div className="print-only-full relative flex-1 flex rounded-r-xl rounded-l-md border border-[#DFC4D2] notebook-spread-shadow bg-[#FFFDF5] min-h-[780px]">
            {/* Left Textured Spine Strip */}
            <div
              aria-hidden="true"
              className="no-print hidden sm:flex w-7 md:w-9 shrink-0 rounded-l-md notebook-spine flex-col items-center justify-between py-10"
            >
              <div className="h-2 w-2 rounded-full bg-white/30" />
              <div className="h-2 w-2 rounded-full bg-white/30" />
              <div className="h-2 w-2 rounded-full bg-white/30" />
            </div>

            {/* Lined Composition Paper Area */}
            <div className="relative flex-1 notebook-paper rounded-r-xl flex flex-col">
              {/* Gold Paper Clip & Satin Ribbon Bookmark */}
              <div className="no-print pointer-events-none absolute -top-5 left-12 z-20 hidden sm:block">
                <GoldPaperClip className="h-14 w-7" />
              </div>
              {isBookmarked && (
                <div className="no-print pointer-events-none absolute -top-1 right-16 z-20 hidden sm:block">
                  <SatinRibbonBookmark className="h-16 w-7" />
                </div>
              )}

              {/* Subtle Pink Margin Rule Workspace */}
              <div className="flex-1 sm:ml-10 md:ml-14 sm:notebook-margin-rule px-4 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col">
                {/* Chapter Header & Functional Toolbar */}
                <div className="border-b border-[#EAD2DF] pb-4 mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs font-medium text-[#7C6872] flex flex-wrap items-center gap-2">
                      <span>Tab {activeMeta.tabNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span>Pretty &amp; Paid Inc.</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {completedCount} / {trackableChapters.length} lessons completed
                      </span>
                    </div>

                    {/* Real Interactive Notebook Controls */}
                    <div className="no-print flex flex-wrap items-center gap-2">
                      {activeMeta.trackable && (
                        <button
                          type="button"
                          onClick={() => onToggleComplete(state.activeChapter)}
                          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            isCompleted
                              ? 'border-[#86B892] bg-[#EDF7EF] text-[#265431]'
                              : 'border-[#E5C5D5] bg-[#FFFDF8] text-[#555158] hover:bg-[#FCE4EC]'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#2E7D44]" />
                          ) : (
                            <Circle className="h-3.5 w-3.5 text-[#B8487D]" />
                          )}
                          <span>{isCompleted ? 'Lesson Completed' : 'Mark Complete'}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onToggleBookmark(state.activeChapter)}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          isBookmarked
                            ? 'border-[#D4AF77] bg-[#FDF6E9] text-[#6E4F1F]'
                            : 'border-[#E5C5D5] bg-[#FFFDF8] text-[#555158] hover:bg-[#FCE4EC]'
                        }`}
                        title="Bookmark this page"
                      >
                        <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-[#D4AF77] text-[#9A7139]' : ''}`} />
                        <span className="hidden sm:inline">{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(state.activeChapter)}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          isFavorited
                            ? 'border-[#D85B91] bg-[#FCE4EC] text-[#7D224D]'
                            : 'border-[#E5C5D5] bg-[#FFFDF8] text-[#555158] hover:bg-[#FCE4EC]'
                        }`}
                        title="Favorite this lesson"
                      >
                        <Heart className={`h-3.5 w-3.5 ${isFavorited ? 'fill-[#D85B91] text-[#D85B91]' : ''}`} />
                        <span className="hidden sm:inline">{isFavorited ? 'Favorited' : 'Favorite'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setMarginOpen((v) => !v)}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          marginOpen || marginNoteValue.trim().length > 0
                            ? 'border-[#E88BB5] bg-[#FCE4EC] text-[#6D2B4C]'
                            : 'border-[#E5C5D5] bg-[#FFFDF8] text-[#555158] hover:bg-[#FCE4EC]'
                        }`}
                      >
                        <StickyNote className="h-3.5 w-3.5" />
                        <span>Sticky Note</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#E5C5D5] bg-[#FFFDF8] px-2.5 py-1.5 text-xs font-medium text-[#555158] hover:bg-[#FCE4EC] whitespace-nowrap shrink-0"
                        title="Print this lesson page"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Print</span>
                      </button>
                    </div>
                  </div>

                  <h1 className="mt-3 font-hand text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#3A3138] leading-tight text-balance">
                    {activeMeta.fullTitle}
                  </h1>
                  <p className="mt-1 font-pencil text-lg text-[#B8487D]">
                    {activeMeta.subtitle}
                  </p>
                </div>

                {/* Expandable Pink Sticky Note for Student Margin Notes */}
                {marginOpen && (
                  <div className="no-print mb-6 sticky-note-pink rounded-md border border-[#F0B4CE] p-4 max-w-xl relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-hand text-xl font-bold text-[#6D2B4C]">
                        My Margin Sticky Note · {activeMeta.tabLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => setMarginOpen(false)}
                        className="text-xs font-medium text-[#6D2B4C] hover:underline"
                      >
                        Hide
                      </button>
                    </div>
                    <AutoTextarea
                      value={marginNoteValue}
                      onChange={(e) => onUpdateMarginNote(state.activeChapter, e.target.value)}
                      placeholder="Jot down reminders, favorite phrases, or questions for this chapter..."
                      className="font-pencil text-[17px] bg-[#FFFDF8]/75 border-[#E8A7C3]"
                    />
                  </div>
                )}

                {/* Chapter Content */}
                <div className="flex-1">{children}</div>

                {/* Bottom Page Footer */}
                <div className="no-print mt-10 pt-5 border-t border-[#EAD2DF] flex flex-wrap items-center justify-between gap-4 text-xs text-[#7C6872]">
                  <span>
                    Prompt Couture by Pretty &amp; Paid Inc. · Saved locally on this device
                  </span>
                  <div className="flex items-center gap-3">
                    {CHAPTERS.findIndex((c) => c.id === state.activeChapter) > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          const idx = CHAPTERS.findIndex((c) => c.id === state.activeChapter);
                          onSelectChapter(CHAPTERS[idx - 1].id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="rounded-md border border-[#E5C5D5] bg-[#FFFDF8] px-3.5 py-2 text-xs font-medium text-[#555158] hover:bg-[#FCE4EC]"
                      >
                        ← Previous Tab
                      </button>
                    )}
                    {CHAPTERS.findIndex((c) => c.id === state.activeChapter) < CHAPTERS.length - 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          const idx = CHAPTERS.findIndex((c) => c.id === state.activeChapter);
                          onSelectChapter(CHAPTERS[idx + 1].id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="rounded-md bg-[#E88BB5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#D85B91]"
                      >
                        Next Tab →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Realistic Colored Right-Edge Notebook Divider Tabs (Desktop xl+) */}
          <aside
            aria-label="Notebook Chapter Divider Tabs"
            className="no-print hidden xl:flex flex-col gap-1.5 py-5 -ml-[1px] w-[176px] shrink-0"
          >
            {CHAPTERS.map((chapter) => {
              const active = state.activeChapter === chapter.id;
              const done = state.completedChapters[chapter.id];
              const bookmarked = state.bookmarks.includes(chapter.id);
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    onSelectChapter(chapter.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  style={{
                    backgroundColor: active ? '#FFFDF5' : chapter.tabColor,
                    color: active ? '#3A3138' : chapter.tabTextColor,
                  }}
                  className={`group relative flex items-center justify-between gap-2 rounded-r-lg border border-l-0 border-[#DEC2D0] px-3 py-2 text-left text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D85B91] ${
                    active
                      ? 'translate-x-0 font-bold shadow-[4px_3px_10px_-4px_rgba(85,45,65,0.22)] z-10'
                      : '-translate-x-1 opacity-90 hover:translate-x-0 hover:opacity-100'
                  }`}
                >
                  <span className="truncate">
                    {chapter.tabNumber}. {chapter.tabLabel}
                  </span>
                  <span className="flex items-center gap-1 shrink-0 text-[11px]">
                    {bookmarked && <span title="Bookmarked">✦</span>}
                    {done && <span title="Completed" className="text-[#2E7D44] font-bold">✓</span>}
                  </span>
                </button>
              );
            })}

            {/* Quick Mobile/Tablet Utility Triggers on Desktop Rail */}
            <div className="mt-4 pl-2 space-y-2">
              <button
                type="button"
                onClick={onOpenSearch}
                className="flex w-full items-center gap-2 rounded-lg border border-[#E5C5D5] bg-[#FFFDF8] px-3 py-2 text-xs font-medium text-[#555158] hover:bg-[#FCE4EC]"
              >
                <Search className="h-3.5 w-3.5 text-[#D85B91]" />
                <span>Search Terms</span>
              </button>
              <button
                type="button"
                onClick={onOpenFlashcards}
                className="flex w-full items-center gap-2 rounded-lg border border-[#E5C5D5] bg-[#FFFDF8] px-3 py-2 text-xs font-medium text-[#555158] hover:bg-[#FCE4EC]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF77]" />
                <span>Flashcards</span>
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Mobile / Tablet Accessible Divider Tabs Drawer */}
      {mobileTabsOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#2C2329]/60 backdrop-blur-[2px] xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Notebook Tabs"
          onClick={() => setMobileTabsOpen(false)}
        >
          <div
            className="h-full w-full max-w-xs overflow-y-auto bg-[#FFFDF7] p-5 shadow-2xl border-l border-[#E6C7D6]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#EAD2DF] pb-3 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#D85B91]" />
                <span className="font-hand text-2xl font-bold text-[#3A3138]">
                  Notebook Tabs
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileTabsOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE4EC] text-[#6D2B4C]"
                aria-label="Close tabs"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Study Tools on Mobile */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                type="button"
                onClick={() => {
                  setMobileTabsOpen(false);
                  onOpenSearch();
                }}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-[#E5C5D5] bg-[#FCE4EC]/50 py-2.5 text-xs font-semibold text-[#5B2542]"
              >
                <Search className="h-3.5 w-3.5" />
                Glossary
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileTabsOpen(false);
                  onOpenFlashcards();
                }}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-[#E5C5D5] bg-[#FDF6E9] py-2.5 text-xs font-semibold text-[#5B4322]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Flashcards
              </button>
            </div>

            <div className="space-y-1.5">
              {CHAPTERS.map((chapter) => {
                const active = state.activeChapter === chapter.id;
                const done = state.completedChapters[chapter.id];
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => {
                      onSelectChapter(chapter.id);
                      setMobileTabsOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{
                      backgroundColor: active ? '#FCE4EC' : '#FFFDF8',
                    }}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-lg border px-3.5 py-2 text-left text-sm ${
                      active
                        ? 'border-[#D85B91] font-bold text-[#5B2542]'
                        : 'border-[#EAD2DF] text-[#4A444C]'
                    }`}
                  >
                    <span>
                      {chapter.tabNumber}. {chapter.tabLabel}
                    </span>
                    {done && <CheckCircle2 className="h-4 w-4 text-[#2E7D44] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
