
export type SavedGuide = {
  id: string;
  application: string;
  complexity: string;
  estimatedEffort: string;
  approvalWait: string;
  oauthType: string;
  prerequisites: string[];
  implementationSteps: string[];
  approvalRequirements: string[];
  blockers: string[];
  scopes: string[];
  documentationUrl: string | null;
  evidenceNote: string;
  nextAction: string;
  confidence: string;
  savedAt: string;
};

const STORAGE_KEY = "authpath_saved_guides";

export function getSavedGuides(): SavedGuide[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveGuide(
  guide: Omit<SavedGuide, "id" | "savedAt">
): SavedGuide {
  const existing = getSavedGuides();

  const newGuide: SavedGuide = {
    ...guide,
    id: crypto.randomUUID(),
    savedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([newGuide, ...existing])
  );

  return newGuide;
}

export function deleteGuide(id: string): void {
  const updated = getSavedGuides().filter(
    (guide) => guide.id !== id
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function getGuideById(id: string): SavedGuide | undefined {
  return getSavedGuides().find((guide) => guide.id === id);
}
