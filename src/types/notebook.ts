export type ChapterId =
  | 'welcome'
  | 'anatomy'
  | 'descriptive'
  | 'vocabulary'
  | 'image-prompting'
  | 'reference-images'
  | 'video-prompting'
  | 'character-consistency'
  | 'editing'
  | 'emergency-room'
  | 'practice'
  | 'revision'
  | 'journal'
  | 'platforms'
  | 'exam'
  | 'graduation';

export interface CoverProfile {
  studentName: string;
  startDate: string;
  creativeGoal: string;
  className: string;
}

export interface WelcomeAssessment {
  contentType: string;
  platforms: string;
  experienceLevel: 'Beginner' | 'Intermediate' | 'Advanced' | '';
  biggestStruggle: string;
  learningGoal: string;
  successVision: string;
  savedAt?: string;
}

export interface PracticeEntryState {
  draft: string;
  revision: string;
  checklistDone: Record<string, boolean>;
  exampleRevealed: boolean;
  completed: boolean;
}

export interface JournalEntry {
  id: string;
  date: string;
  projectName: string;
  aiPlatform: string;
  generationModel: string;
  creativeObjective: string;
  originalPrompt: string;
  expectedResult: string;
  actualResult: string;
  whatWentWrong: string;
  whatWorked: string;
  revisedPrompt: string;
  attempts: number;
  lessonsLearned: string;
  finalOutcome: string;
  referenceImageId?: string;
  firstGenImageId?: string;
  revisedGenImageId?: string;
  finalResultImageId?: string;
  updatedAt: string;
}

export interface ExamAttemptState {
  mcqAnswers: Record<string, number>;
  tfAnswers: Record<string, boolean>;
  errorAnswers: Record<string, number>;
  vocabMatchAnswers: Record<string, string>;
  sequenceAnswers: Record<string, string[]>;
  writtenPrompts: Record<string, string>;
  writtenChecklist: Record<string, boolean>;
  submitted: boolean;
  scorePercent: number | null;
  totalObjective: number;
  correctObjective: number;
  submittedAt?: string;
}

export interface NotebookState {
  isOpen: boolean;
  activeChapter: ChapterId;
  cover: CoverProfile;
  welcomeAssessment: WelcomeAssessment;
  completedChapters: Record<ChapterId, boolean>;
  bookmarks: ChapterId[];
  favorites: ChapterId[];
  marginNotes: Record<ChapterId, string>;
  anatomyAnswers: Record<string, number>;
  descriptiveWork: Record<string, string>;
  referenceMatchAnswers: Record<string, Record<string, string>>;
  videoSequenceAnswers: Record<string, string[]>;
  consistencyDriftFound: Record<string, string[]>;
  editingDrafts: {
    change: string;
    preserve: string;
    placement: string;
    restrictions: string;
  };
  practiceAssignments: Record<string, PracticeEntryState>;
  revisionRevealed: Record<string, boolean>;
  revisionUserNotes: Record<string, string>;
  journalEntries: JournalEntry[];
  personalChecklist: Record<string, boolean>;
  exam: ExamAttemptState;
  certificateDate: string;
}

export interface BackupPayload {
  version: 1;
  exportedAt: string;
  state: NotebookState;
  images: Record<string, string>;
}
