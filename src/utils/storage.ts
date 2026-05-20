import { demoOuting } from '../data/demo';
import type { Outing } from '../types';

const STORAGE_KEY = 'wain_nitla_outings';

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && Boolean(window.localStorage);
}

export function getOutings(): Outing[] {
  if (!canUseStorage()) return [demoOuting];

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([demoOuting]));
    return [demoOuting];
  }

  try {
    const parsed = JSON.parse(saved) as Outing[];
    return Array.isArray(parsed) ? parsed : [demoOuting];
  } catch {
    return [demoOuting];
  }
}

export function saveOutings(outings: Outing[]): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(outings));
}

export function getOuting(id: string): Outing | undefined {
  return getOutings().find((outing) => outing.id === id);
}

export function addOuting(outing: Outing): void {
  const outings = getOutings();
  saveOutings([outing, ...outings]);
}

export function updateOuting(updatedOuting: Outing): void {
  const outings = getOutings().map((outing) => (outing.id === updatedOuting.id ? updatedOuting : outing));
  saveOutings(outings);
}

export function getSavedName(outingId: string): string {
  if (!canUseStorage()) return '';
  return window.localStorage.getItem(`wain_nitla_name_${outingId}`) || '';
}

export function saveName(outingId: string, name: string): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(`wain_nitla_name_${outingId}`, name);
}
