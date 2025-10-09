import { Candidate, Poll, Question, Vote } from '../../types';
import { Account, Client, Databases, ID, OAuthProvider, Query } from 'appwrite';

const ENV = 'selfhost'; // selfhost or cloud

const endpoints = {
  cloud: {
    endpoint: 'https://fra.cloud.appwrite.io/v1',
    project: '68d15c7f001133df3082',
  },
  selfhost: {
    endpoint: 'https://cbnks6m7-443.asse.devtunnels.ms/v1',
    project: 'voting',
  },
};

export const client = new Client()
  .setEndpoint(endpoints[ENV].endpoint) // Your Appwrite Endpoint
  .setProject(endpoints[ENV].project); // Your project ID

export const account = new Account(client);
export const databases = new Databases(client);

export const signInWithGoogle = async () => {
  await account.createOAuth2Session(
    OAuthProvider.Google,
    `${window.location.origin}/dashboard`, // success redirect
    `${window.location.origin}/login` // failure redirect
  );
  const user = await account.get();

  return user;
};

interface QuestionInput {
  question: string;
  limit: number;
  candidates: CandidateInput[];
}

interface CandidateInput {
  name: string;
  party?: string;
  imageUrl?: string;
  bio?: string;
}

// Then in your function:
export const createPoll = async (
  userId: string,
  title: string,
  description: string,
  startDate: Date,
  endDate: Date,
  allowedEmails: string[],
  questions: QuestionInput[]
): Promise<void> => {
  if (!userId) {
    throw new Error('User not authenticated');
  }
  if (!title || questions.length === 0) {
    throw new Error('Title and at least one question are required');
  }

  try {
    const pollData = {
      creatorId: userId,
      title,
      description: description || undefined,
      startDate: startDate.toISOString() || new Date().toISOString(),
      endDate: endDate.toISOString(),
      allowedEmails: allowedEmails.length > 0 ? allowedEmails : undefined,
      votes: [],
      // Use the input types directly
      questions: questions.map((q) => ({
        question: q.question,
        limit: q.limit,
        candidates: q.candidates.map((c) => ({
          name: c.name,
          party: c.party,
          imageUrl: c.imageUrl || `https://avatar.iran.liara.run/username?username=${c.name}`,
          bio: c.bio,
          votes: [],
        })),
      })),
    };

    await databases.createDocument('database', 'polls', Date.now().toString(), pollData);
  } catch (error) {
    console.error('Error creating poll:', error);
    throw new Error('Failed to create poll');
  }
};

export const getPoll = async (): Promise<Poll[]> => {
  try {
    const polls = await databases.listDocuments<Poll>('database', 'polls');
    return polls.documents;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const getVotes = async (): Promise<Vote[]> => {
  try {
    const votes = await databases.listDocuments<Vote>('database', 'votes');
    return votes.documents;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const getCandidates = async (): Promise<Candidate[]> => {
  try {
    const candidates = await databases.listDocuments<Candidate>('database', 'candidates');
    return candidates.documents;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const getQuestions = async (): Promise<Question[]> => {
  try {
    const questionQuestions = await databases.listDocuments<Question>('database', 'questions');
    return questionQuestions.documents;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const getAccount = async () => {
  try {
    const user = await account.get();
    return user;
  } catch (err: any) {
    console.error(err.message);
    return null;
  }
};

export const signOut = async () => {
  try {
    await account.deleteSession('current');
  } catch (err: any) {
    console.error(err.message);
    throw new Error(`Sign out failed: ${err.message}`);
  }
};

export async function getQuestionsByPollId(pollId: string): Promise<Question[]> {
  try {
    const res = await databases.listDocuments('database', 'questions', [Query.equal('polls', pollId)]);
    return res.documents as unknown as Question[];
  } catch (err: any) {
    throw new Error(err.message);
  }
}

export const addVote = async (userId: string, pollId: string, answers: Record<string, string | string[]>) => {
  if (!pollId || !userId) throw new Error('Missing pollId or userId');

  try {
    // flatten answers into an array of candidate IDs
    const allCandidates = Object.values(answers).flatMap((value) =>
      Array.isArray(value) ? value : value ? [value] : []
    );

    if (allCandidates.length === 0) {
      throw new Error('No candidates selected');
    }

    await databases.createDocument(
      'database', // your databaseId
      'votes', // your votes collectionId
      ID.unique(),
      {
        userId,
        polls: pollId,
        candidates: allCandidates,
      }
    );

    return { success: true, candidates: allCandidates };
  } catch (err: any) {
    console.error('Error submitting votes:', err.message);
    throw new Error(err.message);
  }
};

// Check if user is authenticated
export const checkAuthStatus = async (): Promise<boolean> => {
  try {
    await account.get();
    return true;
  } catch {
    return false;
  }
};
