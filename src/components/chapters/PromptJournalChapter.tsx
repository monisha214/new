import React, { useEffect, useState } from 'react';
import { Copy, Download, ImagePlus, Plus, Trash2 } from 'lucide-react';
import { JournalEntry } from '../../types/notebook';
import {
  compressImageFileToDataUrl,
  deleteLocalImage,
  getLocalImage,
  saveLocalImage,
} from '../../utils/storage';
import { AutoTextarea } from '../StationeryDecor';

const CHECKLIST_ITEMS = [
  { id: 'check-subject', label: 'Subject & Subject Count clearly defined (e.g., "one solo woman")' },
  { id: 'check-appearance', label: 'Observable physical appearance (no vague "pretty" or "nice")' },
  { id: 'check-count', label: 'Multi-character spatial separation applied if 2+ people appear' },
  { id: 'check-wardrobe', label: 'Garment fabrics, cuts, and footwear included where visible' },
  { id: 'check-environment', label: '2–3 concrete environment surfaces & background depth specified' },
  { id: 'check-framing', label: 'Camera framing & angle protect head, hands, and shoes' },
  { id: 'check-lighting', label: 'Directional lighting & cohesive photographic aesthetic chosen' },
  { id: 'check-preserve', label: 'Preservation instructions stated for edits, references, or video' },
  { id: 'check-conflicts', label: 'Zero conflicting mediums, contradictory lighting, or bloated filler' },
];

interface LocalPhotoSlotProps {
  label: string;
  imageId?: string;
  onSaveImage: (imageId: string) => void;
  onRemoveImage: (imageId: string) => void;
}

function LocalPhotoSlot({
  label,
  imageId,
  onSaveImage,
  onRemoveImage,
}: LocalPhotoSlotProps) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    let active = true;
    if (!imageId) {
      setDataUrl(null);
      return;
    }
    getLocalImage(imageId).then((res) => {
      if (active) setDataUrl(res);
    });
    return () => {
      active = false;
    };
  }, [imageId]);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const compressed = await compressImageFileToDataUrl(file, 1200);
      const newId = `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      await saveLocalImage(newId, compressed);
      if (imageId) {
        await deleteLocalImage(imageId);
      }
      setDataUrl(compressed);
      onSaveImage(newId);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="rounded-sm border border-[#EAD2DF] bg-[#FFFDF8] p-2.5 shadow-sm flex flex-col">
      <div className="aspect-[4/3] w-full rounded-[2px] bg-[#FAF2F6] border border-[#EFE0E8] flex items-center justify-center overflow-hidden relative">
        {dataUrl ? (
          <img
            src={dataUrl}
            alt={label}
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain"
          />
        ) : (
          <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-1.5 p-3 text-center text-xs text-[#8C6E7C] hover:bg-[#FCE4EC]/50 transition-colors">
            <ImagePlus className="h-5 w-5 text-[#D85B91]" />
            <span>{uploading ? 'Saving locally...' : 'Upload Local Image'}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
          </label>
        )}
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
        <span className="font-hand text-lg font-bold text-[#3A3138]">{label}</span>
        {dataUrl && imageId && (
          <div className="flex items-center gap-2 text-xs">
            <label className="cursor-pointer text-[#B8487D] hover:underline">
              Replace
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
            </label>
            <button
              type="button"
              onClick={async () => {
                await deleteLocalImage(imageId);
                setDataUrl(null);
                onRemoveImage(imageId);
              }}
              className="text-[#8C6E7C] hover:text-[#B83E53]"
              title="Remove local photo"
            >
              Remove
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface PromptJournalChapterProps {
  entries: JournalEntry[];
  personalChecklist: Record<string, boolean>;
  onAddEntry: (entry: JournalEntry) => void;
  onUpdateEntry: (id: string, patch: Partial<JournalEntry>) => void;
  onDeleteEntry: (id: string) => void;
  onToggleChecklist: (id: string) => void;
}

export function PromptJournalChapter({
  entries,
  personalChecklist,
  onAddEntry,
  onUpdateEntry,
  onDeleteEntry,
  onToggleChecklist,
}: PromptJournalChapterProps) {
  const [activeEntryId, setActiveEntryId] = useState<string>(entries[0]?.id || '');
  const [search, setSearch] = useState('');

  const filteredEntries = entries.filter((e) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      e.projectName.toLowerCase().includes(q) ||
      e.aiPlatform.toLowerCase().includes(q) ||
      e.creativeObjective.toLowerCase().includes(q)
    );
  });

  const activeEntry =
    entries.find((e) => e.id === activeEntryId) || filteredEntries[0] || entries[0];

  const handleNewEntry = () => {
    const today = new Date().toISOString().slice(0, 10);
    const created: JournalEntry = {
      id: `journal-${Date.now()}`,
      date: today,
      projectName: 'Untitled Prompt Study',
      aiPlatform: '',
      generationModel: '',
      creativeObjective: '',
      originalPrompt: '',
      expectedResult: '',
      actualResult: '',
      whatWentWrong: '',
      whatWorked: '',
      revisedPrompt: '',
      attempts: 1,
      lessonsLearned: '',
      finalOutcome: '',
      updatedAt: new Date().toISOString(),
    };
    onAddEntry(created);
    setActiveEntryId(created.id);
  };

  const handleDuplicate = async (source: JournalEntry) => {
    const cloneSlot = async (imgId?: string): Promise<string | undefined> => {
      if (!imgId) return undefined;
      const data = await getLocalImage(imgId);
      if (!data) return undefined;
      const newId = `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      await saveLocalImage(newId, data);
      return newId;
    };

    const [referenceImageId, firstGenImageId, revisedGenImageId, finalResultImageId] =
      await Promise.all([
        cloneSlot(source.referenceImageId),
        cloneSlot(source.firstGenImageId),
        cloneSlot(source.revisedGenImageId),
        cloneSlot(source.finalResultImageId),
      ]);

    const copy: JournalEntry = {
      ...source,
      id: `journal-${Date.now()}`,
      projectName: `${source.projectName} (Copy)`,
      referenceImageId,
      firstGenImageId,
      revisedGenImageId,
      finalResultImageId,
      updatedAt: new Date().toISOString(),
    };
    onAddEntry(copy);
    setActiveEntryId(copy.id);
  };

  const handleExportEntry = (entry: JournalEntry) => {
    const text = [
      `PROMPT COUTURE JOURNAL ENTRY`,
      `Project: ${entry.projectName}`,
      `Date: ${entry.date}`,
      `Platform: ${entry.aiPlatform} | Model: ${entry.generationModel}`,
      `Attempts: ${entry.attempts}`,
      `\nCreative Objective:\n${entry.creativeObjective}`,
      `\nOriginal Prompt:\n${entry.originalPrompt}`,
      `\nExpected Result:\n${entry.expectedResult}`,
      `\nActual Result:\n${entry.actualResult}`,
      `\nWhat Went Wrong:\n${entry.whatWentWrong}`,
      `\nWhat Worked:\n${entry.whatWorked}`,
      `\nRevised Prompt:\n${entry.revisedPrompt}`,
      `\nLessons Learned:\n${entry.lessonsLearned}`,
      `\nFinal Outcome:\n${entry.finalOutcome}`,
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${entry.projectName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'journal-entry'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[15px] text-[#433D46] max-w-2xl">
          Track real prompt experiments here. All notes and uploaded reference/generation photos stay 100% local on your device inside browser IndexedDB storage.
        </p>
        <button
          type="button"
          onClick={handleNewEntry}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#D85B91] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2477C] shrink-0"
        >
          <Plus className="h-4 w-4" />
          New Journal Worksheet
        </button>
      </section>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Entry Organizer */}
        <div className="lg:col-span-4 space-y-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter entries by project or platform..."
            className="w-full rounded-lg border border-[#E5C5D5] bg-white px-3.5 py-2 text-xs text-[#3A3138] focus:border-[#D85B91] focus:outline-none"
          />

          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {filteredEntries.map((entry) => {
              const selected = activeEntry?.id === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setActiveEntryId(entry.id)}
                  className={`w-full rounded-lg border p-3 text-left transition-colors ${
                    selected
                      ? 'border-[#D85B91] bg-[#FCE4EC]/60'
                      : 'border-[#EAD2DF] bg-[#FFFDF8] hover:bg-[#FAF2F6]'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#3A3138] truncate">
                    {entry.projectName || 'Untitled Project'}
                  </p>
                  <p className="mt-0.5 text-xs text-[#7C6872] truncate">
                    {entry.date} · {entry.aiPlatform || 'Platform unset'}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Reusable Personal Prompt-Writing Checklist */}
          <div className="rounded-xl border border-[#D4AF77]/70 bg-[#FFFDF6] p-4 space-y-2.5">
            <h3 className="font-hand text-2xl font-bold text-[#5B4322]">
              Reusable Pre-Flight Checklist
            </h3>
            <div className="space-y-1.5">
              {CHECKLIST_ITEMS.map((item) => (
                <label
                  key={item.id}
                  className="flex cursor-pointer items-start gap-2 text-xs text-[#4A444C]"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(personalChecklist[item.id])}
                    onChange={() => onToggleChecklist(item.id)}
                    className="mt-0.5 h-3.5 w-3.5 accent-[#D85B91]"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Active Lined Journal Worksheet */}
        {activeEntry ? (
          <div className="lg:col-span-8 rounded-xl border border-[#E5C5D5] bg-[#FFFDF8] p-5 sm:p-6 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE0E8] pb-3">
              <h2 className="font-hand text-3xl font-bold text-[#B8487D]">
                Prompt Worksheet
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDuplicate(activeEntry)}
                  className="inline-flex items-center gap-1 rounded border border-[#E5C5D5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#555158] hover:bg-[#FCE4EC]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Duplicate
                </button>
                <button
                  type="button"
                  onClick={() => handleExportEntry(activeEntry)}
                  className="inline-flex items-center gap-1 rounded border border-[#E5C5D5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#555158] hover:bg-[#FCE4EC]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export
                </button>
                {entries.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      const remaining = entries.filter((e) => e.id !== activeEntry.id);
                      onDeleteEntry(activeEntry.id);
                      setActiveEntryId(remaining[0]?.id || '');
                    }}
                    className="inline-flex items-center gap-1 rounded border border-[#EBC0C7] bg-[#FFF5F6] px-2.5 py-1.5 text-xs font-medium text-[#8D2835] hover:bg-[#FCEBEC]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                )}
              </div>
            </div>

            {/* Metadata Fields */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-pencil text-sm text-[#555158] mb-1">Project Name</label>
                <input
                  type="text"
                  value={activeEntry.projectName}
                  onChange={(e) =>
                    onUpdateEntry(activeEntry.id, { projectName: e.target.value })
                  }
                  className="w-full rounded-md border border-[#E5C5D5] bg-white px-3 py-2 text-sm text-[#3A3138]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-pencil text-sm text-[#555158] mb-1">Date</label>
                  <input
                    type="date"
                    value={activeEntry.date}
                    onChange={(e) => onUpdateEntry(activeEntry.id, { date: e.target.value })}
                    className="w-full rounded-md border border-[#E5C5D5] bg-white px-3 py-2 text-sm text-[#3A3138] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-pencil text-sm text-[#555158] mb-1">Attempts</label>
                  <input
                    type="number"
                    min={1}
                    value={activeEntry.attempts}
                    onChange={(e) =>
                      onUpdateEntry(activeEntry.id, {
                        attempts: Math.max(1, Number(e.target.value) || 1),
                      })
                    }
                    className="w-full rounded-md border border-[#E5C5D5] bg-white px-3 py-2 text-sm text-[#3A3138] tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block font-pencil text-sm text-[#555158] mb-1">AI Platform</label>
                <input
                  type="text"
                  value={activeEntry.aiPlatform}
                  onChange={(e) =>
                    onUpdateEntry(activeEntry.id, { aiPlatform: e.target.value })
                  }
                  placeholder="e.g., Google Flow, Midjourney, ChatGPT"
                  className="w-full rounded-md border border-[#E5C5D5] bg-white px-3 py-2 text-sm text-[#3A3138]"
                />
              </div>
              <div>
                <label className="block font-pencil text-sm text-[#555158] mb-1">Generation Model</label>
                <input
                  type="text"
                  value={activeEntry.generationModel}
                  onChange={(e) =>
                    onUpdateEntry(activeEntry.id, { generationModel: e.target.value })
                  }
                  placeholder="e.g., Veo 3, Imagen, Midjourney v7, Kling"
                  className="w-full rounded-md border border-[#E5C5D5] bg-white px-3 py-2 text-sm text-[#3A3138]"
                />
              </div>
            </div>

            {/* Local Photographic Slots (4 distinct spaces) */}
            <div className="space-y-2">
              <p className="font-pencil text-base text-[#B8487D]">
                Local Photographic Evidence Slots (Stored Privately on This Device):
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <LocalPhotoSlot
                  label="Reference Image"
                  imageId={activeEntry.referenceImageId}
                  onSaveImage={(id) =>
                    onUpdateEntry(activeEntry.id, { referenceImageId: id })
                  }
                  onRemoveImage={() =>
                    onUpdateEntry(activeEntry.id, { referenceImageId: undefined })
                  }
                />
                <LocalPhotoSlot
                  label="First Generation"
                  imageId={activeEntry.firstGenImageId}
                  onSaveImage={(id) =>
                    onUpdateEntry(activeEntry.id, { firstGenImageId: id })
                  }
                  onRemoveImage={() =>
                    onUpdateEntry(activeEntry.id, { firstGenImageId: undefined })
                  }
                />
                <LocalPhotoSlot
                  label="Revised Generation"
                  imageId={activeEntry.revisedGenImageId}
                  onSaveImage={(id) =>
                    onUpdateEntry(activeEntry.id, { revisedGenImageId: id })
                  }
                  onRemoveImage={() =>
                    onUpdateEntry(activeEntry.id, { revisedGenImageId: undefined })
                  }
                />
                <LocalPhotoSlot
                  label="Final Result"
                  imageId={activeEntry.finalResultImageId}
                  onSaveImage={(id) =>
                    onUpdateEntry(activeEntry.id, { finalResultImageId: id })
                  }
                  onRemoveImage={() =>
                    onUpdateEntry(activeEntry.id, { finalResultImageId: undefined })
                  }
                />
              </div>
            </div>

            {/* Editable Prompt & Reflection Fields */}
            <div className="space-y-4">
              <div>
                <label className="block font-pencil text-sm text-[#555158] mb-1">Creative Objective</label>
                <AutoTextarea
                  value={activeEntry.creativeObjective}
                  onChange={(e) =>
                    onUpdateEntry(activeEntry.id, { creativeObjective: e.target.value })
                  }
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-pencil text-sm text-[#555158] mb-1">Original Prompt</label>
                  <AutoTextarea
                    value={activeEntry.originalPrompt}
                    onChange={(e) =>
                      onUpdateEntry(activeEntry.id, { originalPrompt: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block font-pencil text-sm text-[#555158] mb-1">Revised Prompt</label>
                  <AutoTextarea
                    value={activeEntry.revisedPrompt}
                    onChange={(e) =>
                      onUpdateEntry(activeEntry.id, { revisedPrompt: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-pencil text-sm text-[#555158] mb-1">Expected Result</label>
                  <AutoTextarea
                    value={activeEntry.expectedResult}
                    onChange={(e) =>
                      onUpdateEntry(activeEntry.id, { expectedResult: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block font-pencil text-sm text-[#555158] mb-1">Actual Result</label>
                  <AutoTextarea
                    value={activeEntry.actualResult}
                    onChange={(e) =>
                      onUpdateEntry(activeEntry.id, { actualResult: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-pencil text-sm text-[#555158] mb-1">What Went Wrong?</label>
                  <AutoTextarea
                    value={activeEntry.whatWentWrong}
                    onChange={(e) =>
                      onUpdateEntry(activeEntry.id, { whatWentWrong: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block font-pencil text-sm text-[#555158] mb-1">What Worked?</label>
                  <AutoTextarea
                    value={activeEntry.whatWorked}
                    onChange={(e) =>
                      onUpdateEntry(activeEntry.id, { whatWorked: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-pencil text-sm text-[#555158] mb-1">Lessons Learned</label>
                  <AutoTextarea
                    value={activeEntry.lessonsLearned}
                    onChange={(e) =>
                      onUpdateEntry(activeEntry.id, { lessonsLearned: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block font-pencil text-sm text-[#555158] mb-1">Final Outcome</label>
                  <AutoTextarea
                    value={activeEntry.finalOutcome}
                    onChange={(e) =>
                      onUpdateEntry(activeEntry.id, { finalOutcome: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-8 rounded-xl border border-[#EAD2DF] bg-white p-8 text-center text-sm text-[#7A6B73]">
            Click “New Journal Worksheet” to start recording your experiments.
          </div>
        )}
      </div>
    </div>
  );
}
