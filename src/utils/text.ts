export function cleanText(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

export function sameArabicText(a: string, b: string): boolean {
  return cleanText(a).toLowerCase() === cleanText(b).toLowerCase();
}

export function pluralDay(days: number): string {
  if (days === 1) return 'يوم واحد';
  if (days === 2) return 'يومين';
  if (days >= 3 && days <= 10) return `${days} أيام`;
  return `${days} يوم`;
}
