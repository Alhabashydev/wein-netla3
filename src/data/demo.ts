import type { Outing } from '../types';

export const outingTypes = ['مطعم', 'كافيه', 'بر', 'بحر', 'سينما', 'بولينج', 'قيم نت', 'غيره'] as const;

export const defaultPlaces = ['كافيه', 'مطعم', 'بولينج'];

export const defaultTimes = ['8:00 مساءً', '9:00 مساءً', '10:00 مساءً'];

export const demoOuting: Outing = {
  id: 'abc123',
  name: 'طلعة الخميس',
  type: 'كافيه',
  city: 'الرياض',
  date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString().slice(0, 10),
  mainTime: '21:00',
  notes: 'التجمع عند بيت محمد، والقرار حسب التصويت.',
  createdAt: new Date().toISOString(),
  participants: [
    { id: 'p1', name: 'محمد', status: 'جاي', createdAt: new Date().toISOString() },
    { id: 'p2', name: 'أحمد', status: 'جاي', createdAt: new Date().toISOString() },
    { id: 'p3', name: 'خالد', status: 'يمكن', createdAt: new Date().toISOString() },
    { id: 'p4', name: 'فهد', status: 'ما أقدر', createdAt: new Date().toISOString() },
  ],
  places: [
    { id: 'place1', label: 'كافيه الشباب', voters: ['محمد', 'أحمد', 'خالد'] },
    { id: 'place2', label: 'مطعم', voters: ['فهد'] },
    { id: 'place3', label: 'بولينج', voters: [] },
  ],
  times: [
    { id: 'time1', label: '8:00 مساءً', voters: ['خالد'] },
    { id: 'time2', label: '9:00 مساءً', voters: ['محمد', 'أحمد', 'فهد'] },
    { id: 'time3', label: '10:00 مساءً', voters: [] },
  ],
};
