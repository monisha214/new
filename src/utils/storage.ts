import { BackupPayload, ChapterId, NotebookState } from '../types/notebook';

const STORAGE_KEY = 'prompt_couture_notebook_state_v1';
const DB_NAME = 'prompt_couture_db';
const DB_VERSION = 1;
const IMAGE_STORE = 'journal_images';
const STATE_STORE = 'notebook_state';

export const DEFAULT_COMPLETED: Record<ChapterId, boolean> = {
  welcome: false,
  anatomy: false,
  descriptive: false,
  vocabulary: false,
  'image-prompting': false,
  'reference-images': false,
  'video-prompting': false,
  'character-consistency': false,
  editing: false,
  'emergency-room': false,
  practice: false,
  revision: false,
  journal: false,
  platforms: false,
  exam: false,
  graduation: false,
};

export const DEFAULT_MARGIN_NOTES: Record<ChapterId, string> = {
  welcome: '',
  anatomy: '',
  descriptive: '',
  vocabulary: '',
  'image-prompting': '',
  'reference-images': '',
  'video-prompting': '',
  'character-consistency': '',
  editing: '',
  'emergency-room': '',
  practice: '',
  revision: '',
  journal: '',
  platforms: '',
  exam: '',
  graduation: '',
};

export function createInitialNotebookState(): NotebookState {
  const today = new Date().toISOString().slice(0, 10);
  return {
    isOpen: false,
    activeChapter: 'welcome',
    cover: {
      studentName: '',
      startDate: today,
      creativeGoal: '',
      className: 'AI Prompt Mastery',
    },
    welcomeAssessment: {
      contentType: '',
      platforms: '',
      experienceLevel: '',
      biggestStruggle: '',
      learningGoal: '',
      successVision: '',
    },
    completedChapters: { ...DEFAULT_COMPLETED },
    bookmarks: ['welcome'],
    favorites: [],
    marginNotes: { ...DEFAULT_MARGIN_NOTES },
    anatomyAnswers: {},
    descriptiveWork: {},
    referenceMatchAnswers: {},
    videoSequenceAnswers: {},
    consistencyDriftFound: {},
    editingDrafts: {
      change: '',
      preserve: '',
      placement: '',
      restrictions: '',
    },
    practiceAssignments: {},
    revisionRevealed: {},
    revisionUserNotes: {},
    journalEntries: [
      {
        id: 'sample-entry-1',
        date: today,
        projectName: 'Morning Café Editorial Study',
        aiPlatform: 'Example Study Entry (Edit or Duplicate)',
        generationModel: 'Photorealistic Image Model',
        creativeObjective: 'Create an uncropped full-body editorial portrait outside a sunlit café.',
        originalPrompt: 'Full body photo of a pretty woman outside a cafe.',
        expectedResult: 'A clear head-to-toe shot showing her linen blazer, cream trousers, and pointed heels on pavement.',
        actualResult: 'Model cropped her feet at the ankles and made the background too busy.',
        whatWentWrong: 'Used "full body" without explicitly naming her shoes and ground surface, and omitted lens/space cues.',
        whatWorked: 'The daylight mood and café awning felt natural.',
        revisedPrompt:
          'Full-length editorial photograph of an adult Black woman with oval face and middle-part black body-wave hair, wearing a blush linen blazer, cream wide-leg trousers, and cream pointed-toe heels standing on pale stone pavement outside a sunlit café. Camera positioned far enough back to show generous headroom above her head and stone pavement below her shoes, 35mm lens, soft natural daylight.',
        attempts: 2,
        lessonsLearned: 'Always describe footwear and the ground plane when asking for a true full-body shot.',
        finalOutcome: 'Clean head-to-toe framing with zero cropped feet.',
        updatedAt: new Date().toISOString(),
      },
    ],
    personalChecklist: {
      'check-subject': false,
      'check-appearance': false,
      'check-count': false,
      'check-wardrobe': false,
      'check-environment': false,
      'check-framing': false,
      'check-lighting': false,
      'check-preserve': false,
      'check-conflicts': false,
    },
    exam: {
      mcqAnswers: {},
      tfAnswers: {},
      errorAnswers: {},
      vocabMatchAnswers: {},
      sequenceAnswers: {},
      writtenPrompts: {},
      writtenChecklist: {},
      submitted: false,
      scorePercent: null,
      totalObjective: 0,
      correctObjective: 0,
    },
    certificateDate: today,
  };
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(IMAGE_STORE)) {
        db.createObjectStore(IMAGE_STORE);
      }
      if (!db.objectStoreNames.contains(STATE_STORE)) {
        db.createObjectStore(STATE_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadNotebookState(): Promise<NotebookState> {
  const base = createInitialNotebookState();
  try {
    const rawLocal = localStorage.getItem(STORAGE_KEY);
    if (rawLocal) {
      const parsed = JSON.parse(rawLocal) as Partial<NotebookState>;
      return mergeNotebookState(base, parsed);
    }
  } catch {
    // Fallback to IndexedDB
  }

  try {
    const db = await openDatabase();
    return await new Promise((resolve) => {
      const tx = db.transaction(STATE_STORE, 'readonly');
      const req = tx.objectStore(STATE_STORE).get('current');
      req.onsuccess = () => {
        if (req.result) {
          resolve(mergeNotebookState(base, req.result as Partial<NotebookState>));
        } else {
          resolve(base);
        }
      };
      req.onerror = () => resolve(base);
    });
  } catch {
    return base;
  }
}

function mergeNotebookState(base: NotebookState, incoming: Partial<NotebookState>): NotebookState {
  return {
    ...base,
    ...incoming,
    cover: { ...base.cover, ...(incoming.cover || {}) },
    welcomeAssessment: { ...base.welcomeAssessment, ...(incoming.welcomeAssessment || {}) },
    completedChapters: { ...base.completedChapters, ...(incoming.completedChapters || {}) },
    marginNotes: { ...base.marginNotes, ...(incoming.marginNotes || {}) },
    editingDrafts: { ...base.editingDrafts, ...(incoming.editingDrafts || {}) },
    exam: { ...base.exam, ...(incoming.exam || {}) },
    personalChecklist: { ...base.personalChecklist, ...(incoming.personalChecklist || {}) },
    journalEntries: Array.isArray(incoming.journalEntries) ? incoming.journalEntries : base.journalEntries,
  };
}

export async function saveNotebookState(state: NotebookState): Promise<void> {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage quota exceeded; IndexedDB still stores full state
  }
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STATE_STORE, 'readwrite');
      tx.objectStore(STATE_STORE).put(state, 'current');
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore if IndexedDB blocked
  }
}

export async function saveLocalImage(imageId: string, dataUrl: string): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(IMAGE_STORE, 'readwrite');
    tx.objectStore(IMAGE_STORE).put(dataUrl, imageId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getLocalImage(imageId: string): Promise<string | null> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve) => {
      const tx = db.transaction(IMAGE_STORE, 'readonly');
      const req = tx.objectStore(IMAGE_STORE).get(imageId);
      req.onsuccess = () => resolve((req.result as string) || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function deleteLocalImage(imageId: string): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IMAGE_STORE, 'readwrite');
      tx.objectStore(IMAGE_STORE).delete(imageId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

export async function getAllLocalImages(): Promise<Record<string, string>> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve) => {
      const tx = db.transaction(IMAGE_STORE, 'readonly');
      const store = tx.objectStore(IMAGE_STORE);
      const images: Record<string, string> = {};
      const cursorReq = store.openCursor();
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (cursor) {
          images[String(cursor.key)] = String(cursor.value);
          cursor.continue();
        } else {
          resolve(images);
        }
      };
      cursorReq.onerror = () => resolve({});
    });
  } catch {
    return {};
  }
}

export async function exportFullBackup(state: NotebookState): Promise<BackupPayload> {
  const images = await getAllLocalImages();
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    state,
    images,
  };
}

export async function restoreFullBackup(payload: BackupPayload): Promise<NotebookState> {
  if (!payload || payload.version !== 1 || !payload.state) {
    throw new Error('Invalid Prompt Couture backup file.');
  }
  const merged = mergeNotebookState(createInitialNotebookState(), payload.state);
  await saveNotebookState(merged);
  if (payload.images && typeof payload.images === 'object') {
    for (const [id, dataUrl] of Object.entries(payload.images)) {
      if (typeof dataUrl === 'string' && dataUrl.startsWith('data:image/')) {
        await saveLocalImage(id, dataUrl);
      }
    }
  }
  return merged;
}

export function compressImageFileToDataUrl(file: File, maxDimension = 1280): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
