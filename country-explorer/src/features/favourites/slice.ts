import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface FavouriteEntry {
  countryCode: string;
  note: string;
  createdAt: number;
  updatedAt: number;
}

export interface FavouritesState {
  entries: Record<string, FavouriteEntry>;
}

const loadFromStorage = (): FavouritesState | null => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem('country-explorer:favourites');
    if (!raw) return null;
    return JSON.parse(raw) as FavouritesState;
  } catch {
    return null;
  }
};

const persistToStorage = (state: FavouritesState) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem('country-explorer:favourites', JSON.stringify(state));
  } catch {
    // non-fatal
  }
};

// I keep star state and notes together and persist them here so they never drift out of sync.
const initialState: FavouritesState = loadFromStorage() ?? {
  entries: {},
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite(state, action: PayloadAction<{ countryCode: string }>) {
      const { countryCode } = action.payload;
      const existing = state.entries[countryCode];
      if (existing) {
        delete state.entries[countryCode];
      } else {
        const now = Date.now();
        state.entries[countryCode] = {
          countryCode,
          note: '',
          createdAt: now,
          updatedAt: now,
        };
      }
      persistToStorage(state);
    },
    updateNote(state, action: PayloadAction<{ countryCode: string; note: string }>) {
      const { countryCode, note } = action.payload;
      const existing = state.entries[countryCode];
      if (existing) {
        existing.note = note;
        existing.updatedAt = Date.now();
      } else {
        const now = Date.now();
        state.entries[countryCode] = {
          countryCode,
          note,
          createdAt: now,
          updatedAt: now,
        };
      }
      persistToStorage(state);
    },
  },
});

export const { toggleFavourite, updateNote } = favouritesSlice.actions;
export const favouritesReducer = favouritesSlice.reducer;


