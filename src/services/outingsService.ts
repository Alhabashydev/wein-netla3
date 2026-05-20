import type { AttendanceStatus, Outing, OutingType, Participant, VoteOption } from '../types';
import { supabase } from '../lib/supabase';
import { createId } from '../utils/id';
import {
  addOuting as addLocalOuting,
  getOuting as getLocalOuting,
  getOutings as getLocalOutings,
  updateOuting as updateLocalOuting,
} from '../utils/storage';
import { cleanText } from '../utils/text';

type VoteCategory = 'places' | 'times';

type OutingRow = {
  id: string;
  name: string;
  type: OutingType;
  city: string;
  date: string;
  main_time: string;
  notes: string | null;
  created_at: string;
};

type ParticipantRow = {
  id: string;
  outing_id: string;
  name: string;
  name_norm: string;
  status: AttendanceStatus;
  created_at: string;
};

type VoteOptionRow = {
  id: string;
  outing_id: string;
  category: VoteCategory;
  label: string;
  created_at: string;
};

type VoteRow = {
  id: string;
  outing_id: string;
  option_id: string;
  category: VoteCategory;
  voter_name: string;
  voter_norm: string;
  created_at: string;
};

export function usingSupabase(): boolean {
  return Boolean(supabase);
}

export function normalizeName(name: string): string {
  return cleanText(name)
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[إأآا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');
}

function toOutingRow(outing: Outing): Omit<OutingRow, 'created_at'> & { created_at?: string } {
  return {
    id: outing.id,
    name: outing.name,
    type: outing.type,
    city: outing.city,
    date: outing.date,
    main_time: outing.mainTime,
    notes: outing.notes || null,
    created_at: outing.createdAt,
  };
}

function buildOuting(
  outing: OutingRow,
  participants: ParticipantRow[],
  options: VoteOptionRow[],
  votes: VoteRow[],
): Outing {
  const votersByOption = new Map<string, string[]>();

  for (const vote of votes) {
    const voters = votersByOption.get(vote.option_id) || [];
    voters.push(vote.voter_name);
    votersByOption.set(vote.option_id, voters);
  }

  const toOption = (option: VoteOptionRow): VoteOption => ({
    id: option.id,
    label: option.label,
    voters: votersByOption.get(option.id) || [],
  });

  return {
    id: outing.id,
    name: outing.name,
    type: outing.type,
    city: outing.city,
    date: outing.date,
    mainTime: outing.main_time,
    notes: outing.notes || '',
    createdAt: outing.created_at,
    participants: participants
      .filter((participant) => participant.outing_id === outing.id)
      .map((participant): Participant => ({
        id: participant.id,
        name: participant.name,
        status: participant.status,
        createdAt: participant.created_at,
      })),
    places: options.filter((option) => option.outing_id === outing.id && option.category === 'places').map(toOption),
    times: options.filter((option) => option.outing_id === outing.id && option.category === 'times').map(toOption),
  };
}

async function fetchRelatedRows(outingIds: string[]) {
  if (!supabase || outingIds.length === 0) {
    return { participants: [] as ParticipantRow[], options: [] as VoteOptionRow[], votes: [] as VoteRow[] };
  }

  const [participantsResult, optionsResult, votesResult] = await Promise.all([
    supabase.from('participants').select('*').in('outing_id', outingIds).order('created_at', { ascending: true }),
    supabase.from('vote_options').select('*').in('outing_id', outingIds).order('created_at', { ascending: true }),
    supabase.from('votes').select('*').in('outing_id', outingIds).order('created_at', { ascending: true }),
  ]);

  if (participantsResult.error) throw participantsResult.error;
  if (optionsResult.error) throw optionsResult.error;
  if (votesResult.error) throw votesResult.error;

  return {
    participants: (participantsResult.data || []) as ParticipantRow[],
    options: (optionsResult.data || []) as VoteOptionRow[],
    votes: (votesResult.data || []) as VoteRow[],
  };
}

export async function listOutings(): Promise<Outing[]> {
  if (!supabase) return getLocalOutings();

  const { data, error } = await supabase
    .from('outings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;

  const outingRows = (data || []) as OutingRow[];
  const related = await fetchRelatedRows(outingRows.map((outing) => outing.id));

  return outingRows.map((outing) => buildOuting(outing, related.participants, related.options, related.votes));
}

export async function getOutingById(id: string): Promise<Outing | undefined> {
  if (!supabase) return getLocalOuting(id);

  const { data, error } = await supabase
    .from('outings')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  if (!data) return undefined;

  const related = await fetchRelatedRows([id]);
  return buildOuting(data as OutingRow, related.participants, related.options, related.votes);
}

export async function createOuting(outing: Outing): Promise<Outing> {
  if (!supabase) {
    addLocalOuting(outing);
    return outing;
  }

  const { error: outingError } = await supabase.from('outings').insert(toOutingRow(outing));
  if (outingError) throw outingError;

  const placeRows = outing.places.map((place) => ({
    id: place.id,
    outing_id: outing.id,
    category: 'places' as const,
    label: place.label,
  }));

  const timeRows = outing.times.map((time) => ({
    id: time.id,
    outing_id: outing.id,
    category: 'times' as const,
    label: time.label,
  }));

  const optionRows = [...placeRows, ...timeRows];
  if (optionRows.length > 0) {
    const { error: optionsError } = await supabase.from('vote_options').insert(optionRows);
    if (optionsError) throw optionsError;
  }

  return (await getOutingById(outing.id)) || outing;
}

export async function saveAttendance(outingId: string, name: string, status: AttendanceStatus): Promise<Outing | undefined> {
  const cleanedName = cleanText(name);
  const normalizedName = normalizeName(cleanedName);

  if (!supabase) {
    const outing = getLocalOuting(outingId);
    if (!outing) return undefined;

    const existing = outing.participants.find((participant) => normalizeName(participant.name) === normalizedName);
    const participants = existing
      ? outing.participants.map((participant) => (normalizeName(participant.name) === normalizedName ? { ...participant, name: cleanedName, status } : participant))
      : [...outing.participants, { id: createId('p_'), name: cleanedName, status, createdAt: new Date().toISOString() }];

    const updated = { ...outing, participants };
    updateLocalOuting(updated);
    return updated;
  }

  const { data: existing, error: selectError } = await supabase
    .from('participants')
    .select('id')
    .eq('outing_id', outingId)
    .eq('name_norm', normalizedName)
    .maybeSingle();

  if (selectError) throw selectError;

  if (existing?.id) {
    const { error } = await supabase
      .from('participants')
      .update({ name: cleanedName, status })
      .eq('id', existing.id);
    if (error) throw error;
  } else {
    const { error } = await supabase.from('participants').insert({
      id: createId('p_'),
      outing_id: outingId,
      name: cleanedName,
      name_norm: normalizedName,
      status,
    });
    if (error) throw error;
  }

  return getOutingById(outingId);
}

export async function addVoteOption(outingId: string, category: VoteCategory, label: string): Promise<Outing | undefined> {
  const cleanedLabel = cleanText(label);

  if (!supabase) {
    const outing = getLocalOuting(outingId);
    if (!outing) return undefined;
    const nextOption: VoteOption = { id: createId(category === 'places' ? 'place_' : 'time_'), label: cleanedLabel, voters: [] };
    const updated = { ...outing, [category]: [...outing[category], nextOption] };
    updateLocalOuting(updated);
    return updated;
  }

  const { error } = await supabase.from('vote_options').insert({
    id: createId(category === 'places' ? 'place_' : 'time_'),
    outing_id: outingId,
    category,
    label: cleanedLabel,
  });

  if (error) throw error;
  return getOutingById(outingId);
}

export async function saveVote(outingId: string, category: VoteCategory, optionId: string, voterName: string): Promise<Outing | undefined> {
  const cleanedName = cleanText(voterName);
  const normalizedName = normalizeName(cleanedName);

  if (!supabase) {
    const outing = getLocalOuting(outingId);
    if (!outing) return undefined;

    const nextOptions = outing[category].map((option) => {
      const votersWithoutName = option.voters.filter((voter) => normalizeName(voter) !== normalizedName);
      if (option.id === optionId) return { ...option, voters: [...votersWithoutName, cleanedName] };
      return { ...option, voters: votersWithoutName };
    });

    const updated = { ...outing, [category]: nextOptions };
    updateLocalOuting(updated);
    return updated;
  }

  const { data: existing, error: selectError } = await supabase
    .from('votes')
    .select('id')
    .eq('outing_id', outingId)
    .eq('category', category)
    .eq('voter_norm', normalizedName)
    .maybeSingle();

  if (selectError) throw selectError;

  if (existing?.id) {
    const { error } = await supabase
      .from('votes')
      .update({ option_id: optionId, voter_name: cleanedName })
      .eq('id', existing.id);
    if (error) throw error;
  } else {
    const { error } = await supabase.from('votes').insert({
      id: createId('vote_'),
      outing_id: outingId,
      option_id: optionId,
      category,
      voter_name: cleanedName,
      voter_norm: normalizedName,
    });
    if (error) throw error;
  }

  return getOutingById(outingId);
}

export function subscribeToOuting(outingId: string, onChange: () => void): () => void {
  if (!supabase) return () => undefined;

  const client = supabase;
  const channel = client
    .channel(`outing-${outingId}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'outings', filter: `id=eq.${outingId}` }, onChange)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'participants', filter: `outing_id=eq.${outingId}` }, onChange)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'vote_options', filter: `outing_id=eq.${outingId}` }, onChange)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'votes', filter: `outing_id=eq.${outingId}` }, onChange)
    .subscribe();

  return () => {
    client.removeChannel(channel);
  };
}
