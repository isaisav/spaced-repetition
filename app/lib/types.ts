export type SignUpState = {
  username: string;
  email: string;
  errors?: {
    username?: string[];
    email?: string[];
    password?: string[];
    repeatPassword?: string[];
  };
  success?: boolean;
};

export type SignInState = {
  email: string;
  password: string;
  success?: boolean;
};

export type ProfileState = {
  name: string;
  username: string;
  dateOfBirth: string;
  gender: string;
  success?: boolean;
}

export type Deck = {
  id: string;
  name: string;
  collection_id: string;
};

export type DeckStore = {
  decks: Deck[];
  setDecks: (collection_id: string, decks: Deck[]) => void;
  addDeck: (deck: Deck) => void;
  updateDeckName: (deck_id: string, new_name: string) => void;
};

export type SidebarStore = {
  isOpen: boolean;
  toggleSidebar: () => void;
};

export type Card = {
  id: string;
  front: unknown;
  back: unknown;
};

export type Tag = {
  id: string;
  name: string;
};

export type TagStore = {
  userTagsInitialized: boolean;
  setUserTagsInitialized: (initialized: boolean) => void;
  tags: Tag[];
  setTags: (tags: Tag[]) => void;
  addTag: (tag: Tag) => void;
};

export type SuperMemoCard = {
  /** The number of days until the next review. */
  interval: number;
  /** The number of times the item has been successfully recalled in a row. */
  repetition: number;
  /** The ease factor, which determines how quickly the interval increases. */
  ease_factor: number;
};

/**
 * Represents a grade given to an item during a review session.
 *  - 0-2: Failure to recall (resets repetition)
 *  - 3-5: Successful recall (progresses repetition)
 */
export type SuperMemoGrade = 0 | 1 | 2 | 3 | 4 | 5;
