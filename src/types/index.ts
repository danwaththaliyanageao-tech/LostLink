export type ItemType = 'lost' | 'found';

export type Language = 'en' | 'si' | 'ta';

export type Category =
  | 'Phone'
  | 'Wallet'
  | 'ID / Document'
  | 'Bag'
  | 'Keys'
  | 'Electronics'
  | 'Clothing'
  | 'Jewelry'
  | 'Other';

export type ReportStatus =
  | 'ACTIVE'
  | 'POTENTIAL MATCH'
  | 'CONNECTED'
  | 'RETURN ARRANGED'
  | 'AWAITING CONFIRMATION'
  | 'AWAITING OTHER CONFIRMATION'
  | 'RECONNECTED'
  | 'CLOSED';

export type DemoUserId = 'user-a' | 'user-b';

export interface DemoUser {
  id: DemoUserId;
  displayName: string;
  role: 'lost' | 'found';
  roleLabel: string; // e.g. "Lost Item" or "Finder"
  emailMasked: string;
  phoneMasked: string;
  city: string;
  memberSince: string;
}

export interface User {
  id: string;
  displayName: string;
  email: string;
  phoneMasked?: string;
  city?: string;
  createdAt: string;
}

export interface ItemReport {
  id: string;
  type: ItemType;
  title: string;
  category: Category;
  description: string;
  generalLocation: string; // e.g. "Colombo Fort Railway Station"
  district: string; // e.g. "Colombo", "Kandy", "Galle"
  date: string; // YYYY-MM-DD
  approxTime: string;
  imageUrl?: string;
  additionalDetails?: string;
  contactMethod: 'In-App Secure Connect' | 'Phone (Masked)' | 'Email (Masked)';
  isUserSubmission?: boolean;
  status: ReportStatus;
  createdBy: string;
  createdAt: string;
  isDemo?: boolean;
}

export interface PotentialMatch {
  id: string;
  lostReportId: string;
  foundReportId: string;
  matchScoreReasons: string[];
  similarityLabel: string;
  status: 'PENDING' | 'REQUESTED' | 'DISMISSED' | 'CONNECTED';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'lost_person' | 'finder' | 'system';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface ConnectionRecord {
  id: string;
  potentialMatchId?: string;
  lostItemId: string;
  foundItemId: string;
  lostItemTitle: string;
  foundItemTitle: string;
  otherPartyName: string;
  status: 'POTENTIAL MATCH' | 'CONNECTED' | 'RETURN ARRANGED' | 'AWAITING OTHER CONFIRMATION' | 'RECONNECTED';
  finderConfirmed: boolean;
  receiverConfirmed: boolean; // Person who lost it
  finderConfirmedAt?: string;
  receiverConfirmedAt?: string;
  meetingPlaceNote?: string;
  certificateId?: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface VerifiedReturn {
  id: string;
  connectionId: string;
  certificateId: string;
  finderDisplayName: string;
  itemTitle: string;
  confirmedDate: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  displayName: string;
  roleLabel: string;
  emailMasked: string;
  phoneMasked: string;
  city: string;
  memberSince: string;
  reportsCount: number;
  successfulReunions: number;
  verifiedReturnsCount: number;
}
