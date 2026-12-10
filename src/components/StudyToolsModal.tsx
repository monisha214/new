import React, { useMemo, useState } from 'react';
import { AlertTriangle, Check, Download, RotateCcw, Search, Upload, X } from 'lucide-react';
import { ANATOMY_COMPONENTS, VOCAB_ENTRIES } from '../data/curriculumCore';
import { EMERGENCY_CASES } from '../data/curriculumAdvanced';
import { BackupPayload, ChapterId, NotebookState } from '../types/notebook';
import { exportFullBackup, restoreFullBackup } from '../utils/storage';

interface SearchGlossaryModalProps {
  onClose: () => void;
  onJumpToChapter: (id: ChapterId) => void;
}

export function SearchGlossaryModal({ onClose, onJumpToChapter }: SearchGlossaryModalProps) {
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const all = [
      ...VOCAB_ENTRIES.map((v) => ({
        id: v.id,
        title: v.term,
        group: `Visual Vocabulary · ${v.category}`,
        description: `${v.whenToUse} Prompt phrase: "${v.promptPhrase}"`,
        chapter: 'vocabulary' as ChapterId,
      })),
      ...ANATOMY_COMPONENTS.map((a) => ({
        id: a.id,
        title: a.label,
        group: 'Prompt Anatomy',
        description: `${a.definition} ${a.whenNecessary}`,
        chapter: 'anatomy' as ChapterId,
      })),
      ...EMERGENCY_CASES.map((e) => ({
        id: e.id,
        title: e.issueTitle,
        group: `Prompt ER · ${e.category}`,
        description: `${e.whatHappened} Fix: ${e.howToImprove}`,
        chapter: 'emergency-room' as ChapterId,
      })),
    ];
    const q = query.trim().toLowerCase();
    if (!q) return all.slice(0, 18);
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2329]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Searchable Prompt Terminology"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col rounded-xl border border-[#E5C5D5] bg-[#FFFDF7] p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAD2DF] pb-3">
          <div>
            <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
              Search Notebook Terminology
            </h2>
            <p className="text-xs text-[#6E626A]">
              Search camera framing, lighting, prompt components, and troubleshooting fixes.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE4EC] text-[#6D2B4C]"
            aria-label="Close glossary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative mt-4">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B8487D]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try 'cowboy shot', 'golden hour', 'extra fingers', 'preservation'..."
            autoFocus
            className="w-full rounded-lg border border-[#E2C0D0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#3A3138] focus:border-[#D85B91] focus:outline-none"
          />
        </div>

        <div className="mt-4 flex-1 overflow-y-auto space-y-2.5 pr-1">
          {items.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#7A6B73]">
              No matching notebook terms found for "{query}".
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-[#EFE0E8] bg-white p-3.5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-hand text-2xl font-bold text-[#3A3138]">
                    {item.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToChapter(item.chapter);
                      onClose();
                    }}
                    className="text-xs font-semibold text-[#D85B91] hover:underline shrink-0"
                  >
                    Open Chapter →
                  </button>
                </div>
                <p className="text-[11px] font-medium text-[#8C6E7C]">{item.group}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4F4953]">{item.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function FlashcardsModal({ onClose }: { onClose: () => void }) {
  const deck = useMemo(
    () => [
      ...VOCAB_ENTRIES.map((v) => ({
        id: v.id,
        category: v.category.toUpperCase(),
        front: v.term,
        back: `${v.whenToUse}\n\nSample phrasing: "${v.promptPhrase}"`,
      })),
      ...ANATOMY_COMPONENTS.slice(0, 8).map((a) => ({
        id: a.id,
        category: 'PROMPT ANATOMY',
        front: a.label,
        back: `${a.definition}\n\nWhen needed: ${a.whenNecessary}`,
      })),
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = deck[index];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2329]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Study Flashcards"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-[#E5C5D5] bg-[#FFFDF7] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAD2DF] pb-3">
          <div>
            <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
              Study Flashcards
            </h2>
            <p className="text-xs text-[#6E626A] tabular-nums">
              Card {index + 1} of {deck.length} · Tap card to flip
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE4EC] text-[#6D2B4C]"
            aria-label="Close flashcards"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="mt-5 flex min-h-[240px] w-full flex-col items-center justify-center rounded-xl border-2 border-[#E8C5D6] bg-[#FFFDF8] p-6 text-center shadow-sm transition-colors hover:border-[#D85B91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D85B91]"
        >
          <span className="text-xs font-semibold tracking-wider text-[#B8487D]">
            {card.category} · {flipped ? 'ANSWER' : 'TERM'}
          </span>
          {!flipped ? (
            <p className="mt-4 font-hand text-4xl font-bold text-[#3A3138]">{card.front}</p>
          ) : (
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#48434B]">
              {card.back}
            </p>
          )}
          <span className="mt-6 text-xs text-[#8C6E7C]">
            {flipped ? 'Click to see term' : 'Click to reveal explanation'}
          </span>
        </button>

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setFlipped(false);
              setIndex((i) => (i - 1 + deck.length) % deck.length);
            }}
            className="rounded-lg border border-[#E5C5D5] bg-white px-4 py-2 text-xs font-semibold text-[#555158] hover:bg-[#FCE4EC]"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => {
              setFlipped(false);
              setIndex((i) => (i + 1) % deck.length);
            }}
            className="rounded-lg bg-[#D85B91] px-5 py-2 text-xs font-semibold text-white hover:bg-[#C2477C]"
          >
            Next Card →
          </button>
        </div>
      </div>
    </div>
  );
}

interface BackupModalProps {
  state: NotebookState;
  onRestoreState: (restored: NotebookState) => void;
  onResetAll: () => void;
  onClose: () => void;
}

export function BackupModal({ state, onRestoreState, onResetAll, onClose }: BackupModalProps) {
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleDownloadBackup = async () => {
    try {
      setErrorMsg(null);
      const payload = await exportFullBackup(state);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `prompt-couture-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setStatusMsg('Backup file downloaded! Store it somewhere safe so your notes and journal images are never lost.');
    } catch {
      setErrorMsg('Could not generate backup file.');
    }
  };

  const handleRestoreFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setErrorMsg(null);
      const text = await file.text();
      const parsed = JSON.parse(text) as BackupPayload;
      const restored = await restoreFullBackup(parsed);
      onRestoreState(restored);
      setStatusMsg('Notebook restored successfully with your saved lessons, notes, and journal photos!');
    } catch {
      setErrorMsg('That file does not appear to be a valid Prompt Couture backup (.json).');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2329]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Backup and Restore Notebook"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-[#E5C5D5] bg-[#FFFDF7] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAD2DF] pb-3">
          <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
            Backup &amp; Restore Notebook
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE4EC] text-[#6D2B4C]"
            aria-label="Close backup modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 rounded-lg border border-[#EED3A8] bg-[#FDF6E9] p-3.5 text-xs leading-relaxed text-[#5B4322] flex gap-2.5">
          <AlertTriangle className="h-4 w-4 text-[#B78233] shrink-0 mt-0.5" />
          <div>
            <strong>Offline Local Storage Notice:</strong> All progress, margin notes, journal entries, and uploaded photos are saved privately on your device inside browser storage (IndexedDB / localStorage). Clearing your browser cache or site data will erase saved work—export a regular backup file below!
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D85B91] px-4 py-3 text-sm font-semibold text-white hover:bg-[#C2477C]"
          >
            <Download className="h-4 w-4" />
            Export Complete Backup (.json)
          </button>

          <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF77] bg-white px-4 py-3 text-sm font-semibold text-[#5B4322] hover:bg-[#FDF6E9]">
            <Upload className="h-4 w-4" />
            <span>Restore From Backup File (.json)</span>
            <input type="file" accept=".json,application/json" onChange={handleRestoreFile} className="hidden" />
          </label>
        </div>

        {statusMsg && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#98C8A2] bg-[#EDF7EF] p-3 text-xs text-[#265431]">
            <Check className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{statusMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div className="mt-4 rounded-lg border border-[#E29CA6] bg-[#FCEBEC] p-3 text-xs text-[#7D222E]">
            {errorMsg}
          </div>
        )}

        <div className="mt-6 border-t border-[#EAD2DF] pt-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C6E7C] hover:text-[#B9394C]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset notebook to fresh blank copy
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E29CA6] bg-[#FCEBEC] p-3">
              <span className="text-xs font-medium text-[#7D222E]">
                Erase all local notes and progress?
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded border border-[#D8C5CE] bg-white px-3 py-1 text-xs font-medium text-[#555158]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                    setStatusMsg('Notebook reset to clean starter state.');
                  }}
                  className="rounded bg-[#C94B63] px-3 py-1 text-xs font-semibold text-white"
                >
                  Confirm Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
