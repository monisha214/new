/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { CHAPTERS } from './data/chaptersMeta';
import { ChapterId, JournalEntry, NotebookState } from './types/notebook';
import {
  createInitialNotebookState,
  loadNotebookState,
  saveNotebookState,
} from './utils/storage';
import { NotebookCover } from './components/NotebookCover';
import { NotebookShell } from './components/NotebookShell';
import {
  BackupModal,
  FlashcardsModal,
  SearchGlossaryModal,
} from './components/StudyToolsModal';
import { WelcomeChapter } from './components/chapters/WelcomeChapter';
import { PromptAnatomyChapter } from './components/chapters/PromptAnatomyChapter';
import { DescriptiveWritingChapter } from './components/chapters/DescriptiveWritingChapter';
import { VisualVocabularyChapter } from './components/chapters/VisualVocabularyChapter';
import { ImagePromptingChapter } from './components/chapters/ImagePromptingChapter';
import { ReferenceImagesChapter } from './components/chapters/ReferenceImagesChapter';
import { VideoPromptingChapter } from './components/chapters/VideoPromptingChapter';
import { CharacterConsistencyChapter } from './components/chapters/CharacterConsistencyChapter';
import { EditingChapter } from './components/chapters/EditingChapter';
import { EmergencyRoomChapter } from './components/chapters/EmergencyRoomChapter';
import { PracticeClassroomChapter } from './components/chapters/PracticeClassroomChapter';
import { RevisionWorkshopChapter } from './components/chapters/RevisionWorkshopChapter';
import { PromptJournalChapter } from './components/chapters/PromptJournalChapter';
import { PlatformGuideChapter } from './components/chapters/PlatformGuideChapter';
import { FinalExamChapter } from './components/chapters/FinalExamChapter';
import { GraduationReportChapter } from './components/chapters/GraduationReportChapter';

export default function App() {
  const [state, setState] = useState<NotebookState>(() => createInitialNotebookState());
  const [hydrated, setHydrated] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [flashcardsOpen, setFlashcardsOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);

  useEffect(() => {
    let active = true;
    loadNotebookState().then((loaded) => {
      if (active) {
        setState(loaded);
        setHydrated(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveNotebookState(state);
  }, [state, hydrated]);

  const trackable = CHAPTERS.filter((c) => c.trackable);
  const completedCount = trackable.filter((c) => state.completedChapters[c.id]).length;

  const toggleItemInArray = (list: ChapterId[], id: ChapterId): ChapterId[] =>
    list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

  const renderChapter = () => {
    switch (state.activeChapter) {
      case 'welcome':
        return (
          <WelcomeChapter
            state={state}
            onUpdateAssessment={(patch) =>
              setState((s) => ({
                ...s,
                welcomeAssessment: { ...s.welcomeAssessment, ...patch },
              }))
            }
            onSelectChapter={(id) => setState((s) => ({ ...s, activeChapter: id }))}
          />
        );

      case 'anatomy':
        return (
          <PromptAnatomyChapter
            answers={state.anatomyAnswers}
            onSelectAnswer={(exId, optIdx) =>
              setState((s) => ({
                ...s,
                anatomyAnswers: { ...s.anatomyAnswers, [exId]: optIdx },
              }))
            }
          />
        );

      case 'descriptive':
        return (
          <DescriptiveWritingChapter
            work={state.descriptiveWork}
            onUpdateWork={(key, val) =>
              setState((s) => ({
                ...s,
                descriptiveWork: { ...s.descriptiveWork, [key]: val },
              }))
            }
          />
        );

      case 'vocabulary':
        return <VisualVocabularyChapter onOpenFlashcards={() => setFlashcardsOpen(true)} />;

      case 'image-prompting':
        return <ImagePromptingChapter />;

      case 'reference-images':
        return (
          <ReferenceImagesChapter
            matchAnswers={state.referenceMatchAnswers}
            onSelectMatch={(exId, elId, refLabel) =>
              setState((s) => ({
                ...s,
                referenceMatchAnswers: {
                  ...s.referenceMatchAnswers,
                  [exId]: {
                    ...(s.referenceMatchAnswers[exId] || {}),
                    [elId]: refLabel,
                  },
                },
              }))
            }
          />
        );

      case 'video-prompting':
        return (
          <VideoPromptingChapter
            sequenceAnswers={state.videoSequenceAnswers}
            onUpdateSequence={(exId, ordered) =>
              setState((s) => ({
                ...s,
                videoSequenceAnswers: { ...s.videoSequenceAnswers, [exId]: ordered },
              }))
            }
          />
        );

      case 'character-consistency':
        return (
          <CharacterConsistencyChapter
            driftFound={state.consistencyDriftFound}
            onToggleDrift={(drillId, traitId) =>
              setState((s) => {
                const current = s.consistencyDriftFound[drillId] || [];
                const updated = current.includes(traitId)
                  ? current.filter((x) => x !== traitId)
                  : [...current, traitId];
                return {
                  ...s,
                  consistencyDriftFound: {
                    ...s.consistencyDriftFound,
                    [drillId]: updated,
                  },
                };
              })
            }
          />
        );

      case 'editing':
        return (
          <EditingChapter
            drafts={state.editingDrafts}
            onUpdateDrafts={(patch) =>
              setState((s) => ({
                ...s,
                editingDrafts: { ...s.editingDrafts, ...patch },
              }))
            }
          />
        );

      case 'emergency-room':
        return <EmergencyRoomChapter />;

      case 'practice':
        return (
          <PracticeClassroomChapter
            entries={state.practiceAssignments}
            onUpdateEntry={(id, patch) =>
              setState((s) => {
                const existing = s.practiceAssignments[id] ?? {
                  draft: '',
                  revision: '',
                  checklistDone: {},
                  exampleRevealed: false,
                  completed: false,
                };
                return {
                  ...s,
                  practiceAssignments: {
                    ...s.practiceAssignments,
                    [id]: {
                      ...existing,
                      ...patch,
                    },
                  },
                };
              })
            }
          />
        );

      case 'revision':
        return (
          <RevisionWorkshopChapter
            revealed={state.revisionRevealed}
            userNotes={state.revisionUserNotes}
            onToggleReveal={(id) =>
              setState((s) => ({
                ...s,
                revisionRevealed: {
                  ...s.revisionRevealed,
                  [id]: !s.revisionRevealed[id],
                },
              }))
            }
            onUpdateNote={(id, text) =>
              setState((s) => ({
                ...s,
                revisionUserNotes: { ...s.revisionUserNotes, [id]: text },
              }))
            }
          />
        );

      case 'journal':
        return (
          <PromptJournalChapter
            entries={state.journalEntries}
            personalChecklist={state.personalChecklist}
            onAddEntry={(entry: JournalEntry) =>
              setState((s) => ({
                ...s,
                journalEntries: [entry, ...s.journalEntries],
              }))
            }
            onUpdateEntry={(id, patch) =>
              setState((s) => ({
                ...s,
                journalEntries: s.journalEntries.map((e) =>
                  e.id === id ? { ...e, ...patch, updatedAt: new Date().toISOString() } : e
                ),
              }))
            }
            onDeleteEntry={(id) =>
              setState((s) => ({
                ...s,
                journalEntries: s.journalEntries.filter((e) => e.id !== id),
              }))
            }
            onToggleChecklist={(id) =>
              setState((s) => ({
                ...s,
                personalChecklist: {
                  ...s.personalChecklist,
                  [id]: !s.personalChecklist[id],
                },
              }))
            }
          />
        );

      case 'platforms':
        return <PlatformGuideChapter />;

      case 'exam':
        return (
          <FinalExamChapter
            exam={state.exam}
            onUpdateExam={(patch) =>
              setState((s) => ({ ...s, exam: { ...s.exam, ...patch } }))
            }
            onJumpToGraduation={() =>
              setState((s) => ({ ...s, activeChapter: 'graduation' }))
            }
          />
        );

      case 'graduation':
        return (
          <GraduationReportChapter
            state={state}
            onUpdateName={(studentName) =>
              setState((s) => ({ ...s, cover: { ...s.cover, studentName } }))
            }
            onUpdateCertificateDate={(certificateDate) =>
              setState((s) => ({ ...s, certificateDate }))
            }
            onSelectChapter={(id) => setState((s) => ({ ...s, activeChapter: id }))}
          />
        );

      default:
        return null;
    }
  };

  return (
    <>
      {!state.isOpen ? (
        <NotebookCover
          profile={state.cover}
          onChangeProfile={(patch) =>
            setState((s) => ({ ...s, cover: { ...s.cover, ...patch } }))
          }
          onOpenNotebook={() => setState((s) => ({ ...s, isOpen: true }))}
          completedCount={completedCount}
          totalTrackable={trackable.length}
        />
      ) : (
        <NotebookShell
          state={state}
          onSelectChapter={(id) => setState((s) => ({ ...s, activeChapter: id }))}
          onCloseCover={() => setState((s) => ({ ...s, isOpen: false }))}
          onToggleComplete={(id) =>
            setState((s) => ({
              ...s,
              completedChapters: {
                ...s.completedChapters,
                [id]: !s.completedChapters[id],
              },
            }))
          }
          onToggleBookmark={(id) =>
            setState((s) => ({
              ...s,
              bookmarks: toggleItemInArray(s.bookmarks, id),
            }))
          }
          onToggleFavorite={(id) =>
            setState((s) => ({
              ...s,
              favorites: toggleItemInArray(s.favorites, id),
            }))
          }
          onUpdateMarginNote={(id, note) =>
            setState((s) => ({
              ...s,
              marginNotes: { ...s.marginNotes, [id]: note },
            }))
          }
          onOpenSearch={() => setSearchOpen(true)}
          onOpenFlashcards={() => setFlashcardsOpen(true)}
          onOpenBackup={() => setBackupOpen(true)}
        >
          {renderChapter()}
        </NotebookShell>
      )}

      {searchOpen && (
        <SearchGlossaryModal
          onClose={() => setSearchOpen(false)}
          onJumpToChapter={(id) => setState((s) => ({ ...s, isOpen: true, activeChapter: id }))}
        />
      )}

      {flashcardsOpen && <FlashcardsModal onClose={() => setFlashcardsOpen(false)} />}

      {backupOpen && (
        <BackupModal
          state={state}
          onRestoreState={(restored) => setState(restored)}
          onResetAll={() => setState(createInitialNotebookState())}
          onClose={() => setBackupOpen(false)}
        />
      )}
    </>
  );
}
