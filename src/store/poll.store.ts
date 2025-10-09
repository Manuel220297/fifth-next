import { getPoll } from '@/services/appwrite';
import { Poll } from '../../types';
import { create } from 'zustand';

interface PollState {
  polls: Poll[];
  loading: boolean;
  error: string | null;
  fetchPolls: () => Promise<void>;
}

export const usePollStore = create<PollState>((set) => ({
  polls: [],
  loading: false,
  error: null,

  fetchPolls: async () => {
    set({ loading: true, error: null });
    try {
      const data = await getPoll();
      set({ polls: data });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch polls' });
    } finally {
      set({ loading: false });
    }
  },
}));
