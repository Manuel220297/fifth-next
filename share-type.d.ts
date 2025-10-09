// Candidate document
export interface Candidate {
  name: string;
  imageUrl?: string;
  bio?: string;
  party?: string;
  questions: Question;
  votes: Vote[];
}

// Poll document
export interface Poll {
  creatorId: string;
  title: string;
  description?: string;
  startDate?: string;
  endDate: string;
  isPublic: boolean;
  allowedEmails?: string[];
  questions: Question[];
  votes: Vote[];
  imageUrl?: string;
}

// Question document
export interface Question {
  polls: Poll;
  question: string;
  candidates: Candidate[];
  limit: number;
}

// Vote document
export interface Vote {
  candidates: Candidate[];
  polls: Poll;
  userId: string;
}
