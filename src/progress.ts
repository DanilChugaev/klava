import { PROGRESS_VERSION, STORAGE_PROGRESS_KEY } from './constants';
import type { StoredProgress, TypingLevel } from './types';

export interface LoadedProgress {
  readonly completedLevelIds: Set<string>;
  readonly canWrite: boolean;
}

function getStorage(): Storage | undefined {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage;
  } catch {
    return undefined;
  }
}

function normalizeCompletedLevelIds(
  ids: readonly string[],
  levels: readonly TypingLevel[],
): { completedLevelIds: Set<string>; isValid: boolean } {
  const storedIds = new Set<string>();
  let isValid = true;

  for (const id of ids) {
    if (storedIds.has(id) || !levels.some(level => level.id === id)) {
      isValid = false;
    }
    storedIds.add(id);
  }

  const completedLevelIds = new Set<string>();
  let foundGap = false;

  for (const level of levels) {
    if (storedIds.has(level.id)) {
      if (foundGap) {
        isValid = false;
        break;
      }
      completedLevelIds.add(level.id);
    } else {
      foundGap = true;
    }
  }

  return { completedLevelIds, isValid };
}

export function loadProgress(levels: readonly TypingLevel[]): LoadedProgress {
  const storage = getStorage();
  if (!storage) return { completedLevelIds: new Set(), canWrite: false };

  let serialized: string | null;
  try {
    serialized = storage.getItem(STORAGE_PROGRESS_KEY);
  } catch {
    return { completedLevelIds: new Set(), canWrite: false };
  }

  if (serialized === null) {
    return { completedLevelIds: new Set(), canWrite: true };
  }

  let data: unknown;
  try {
    data = JSON.parse(serialized);
  } catch {
    return { completedLevelIds: new Set(), canWrite: true };
  }

  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return { completedLevelIds: new Set(), canWrite: true };
  }

  const record = data as Record<string, unknown>;
  if (
    typeof record.version === 'number' &&
    Number.isInteger(record.version) &&
    record.version > PROGRESS_VERSION
  ) {
    return { completedLevelIds: new Set(), canWrite: false };
  }

  if (
    record.version !== PROGRESS_VERSION ||
    !Array.isArray(record.completedLevelIds) ||
    !record.completedLevelIds.every(
      (id): id is string => typeof id === 'string',
    )
  ) {
    return { completedLevelIds: new Set(), canWrite: true };
  }

  const storedProgress: StoredProgress = {
    version: PROGRESS_VERSION,
    completedLevelIds: record.completedLevelIds,
  };

  const normalized = normalizeCompletedLevelIds(
    storedProgress.completedLevelIds,
    levels,
  );

  return {
    completedLevelIds: normalized.completedLevelIds,
    canWrite: normalized.isValid,
  };
}

export function saveProgress(
  completedLevelIds: ReadonlySet<string>,
  levels: readonly TypingLevel[],
): boolean {
  const storage = getStorage();
  if (!storage) return false;

  const data: StoredProgress = {
    version: PROGRESS_VERSION,
    completedLevelIds: levels
      .filter(level => completedLevelIds.has(level.id))
      .map(level => level.id),
  };

  try {
    storage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
