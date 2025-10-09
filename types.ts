import { Models } from 'appwrite';
import * as Shared from '../shared/share-type';

export type Candidate = Shared.Candidate & Models.Document;
export type Poll = Shared.Poll & Models.Document;
export type Question = Shared.Question & Models.Document;
export type Vote = Shared.Vote & Models.Document;
