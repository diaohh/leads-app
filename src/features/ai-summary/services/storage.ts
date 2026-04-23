import { AI_SUMMARY_STORAGE_KEY } from "../constants";
import type { CachedAiSummary } from "../types";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

const listeners = new Set<() => void>();

export function subscribeToCachedSummary(callback: () => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function notify(): void {
  listeners.forEach((cb) => cb());
}

let snapshotRaw: string | null = null;
let snapshotValue: CachedAiSummary | null = null;

export function getCachedSummary(): CachedAiSummary | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(AI_SUMMARY_STORAGE_KEY);
  if (raw === snapshotRaw) return snapshotValue;
  snapshotRaw = raw;
  if (!raw) {
    snapshotValue = null;
    return snapshotValue;
  }
  try {
    const parsed = JSON.parse(raw) as CachedAiSummary;
    if (
      parsed &&
      typeof parsed === "object" &&
      parsed.summary &&
      typeof parsed.generatedAt === "string" &&
      typeof parsed.model === "string"
    ) {
      snapshotValue = parsed;
    } else {
      snapshotValue = null;
    }
  } catch {
    snapshotValue = null;
  }
  return snapshotValue;
}

export function setCachedSummary(value: CachedAiSummary): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(AI_SUMMARY_STORAGE_KEY, JSON.stringify(value));
  notify();
}

export function clearCachedSummary(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(AI_SUMMARY_STORAGE_KEY);
  notify();
}
