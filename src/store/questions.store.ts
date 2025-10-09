import { getQuestionsByPollId } from '@/services/appwrite';
import { Question } from '../../types';
import { create } from 'zustand';

interface QuestionState {
  questions: Question[];
  loading: boolean;
  error: string | null;
  fetchQuestions: (pollId?: string) => Promise<void>;
}

export const useQuestionStore = create<QuestionState>((set) => ({
  questions: [],
  loading: false,
  error: null,

  fetchQuestions: async (pollId?: string) => {
    set({ loading: true, error: null });
    try {
      const filteredQuestions = await getQuestionsByPollId(pollId as string);
      set({ questions: filteredQuestions });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch questions' });
    } finally {
      set({ loading: false });
    }
  },
}));
