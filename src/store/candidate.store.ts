import { getCandidates } from '@/services/appwrite';
import { Candidate } from '../../types';
import { create } from 'zustand';

interface CandidateState {
  candidates: Candidate[];
  loading: boolean;
  error: string | null;
  fetchCandidates: (pollId?: string) => Promise<void>;
}

export const useCandidateStore = create<CandidateState>((set) => ({
  candidates: [],
  loading: false,
  error: null,

  fetchCandidates: async (pollId?: string) => {
    set({ loading: true, error: null });
    try {
      const allCandidates = await getCandidates();

      // Filter if pollId is provided
      const filtered = pollId
        ? allCandidates.filter((c) => {
            console.log('Candidate:', c.name);
            console.log('Candidate Question:', c.questions);
            console.log('Candidate Poll ID:', c.questions?.polls?.$id);
            console.log('Target Poll ID:', pollId);
            const match = c.questions?.polls?.$id === pollId;
            console.log('Match?', match);
            return match;
          })
        : allCandidates;

      console.log('Filtered Candidates:', filtered);
      set({ candidates: filtered });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch candidates' });
    } finally {
      set({ loading: false });
    }
  },
}));
