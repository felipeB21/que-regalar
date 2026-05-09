export interface RecipientCategory {
  id: string;
  label: string;
}

export interface Relation {
  id: string;
  label: string;
  category: string;
}

export interface Interest {
  id: string;
  label: string;
}

export interface GiftSuggestion {
  id: string;
  title: string;
  interests: string[];
  recipients: string[];
  image?: string;
}
