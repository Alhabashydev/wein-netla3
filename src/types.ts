export type OutingType = 'مطعم' | 'كافيه' | 'بر' | 'بحر' | 'سينما' | 'بولينج' | 'قيم نت' | 'غيره';

export type AttendanceStatus = 'جاي' | 'يمكن' | 'ما أقدر';

export interface Participant {
  id: string;
  name: string;
  status: AttendanceStatus;
  createdAt: string;
}

export interface VoteOption {
  id: string;
  label: string;
  voters: string[];
}

export interface Outing {
  id: string;
  name: string;
  type: OutingType;
  city: string;
  date: string;
  mainTime: string;
  notes?: string;
  places: VoteOption[];
  times: VoteOption[];
  participants: Participant[];
  createdAt: string;
}

export type ToastTone = 'success' | 'error' | 'info';

export interface ToastItem {
  id: string;
  message: string;
  tone: ToastTone;
}
