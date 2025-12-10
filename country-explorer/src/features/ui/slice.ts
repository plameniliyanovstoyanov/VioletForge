import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type RegionFilter = 'all' | 'Africa' | 'Americas' | 'Asia' | 'Europe' | 'Oceania';

export interface UiState {
  searchTerm: string;
  region: RegionFilter;
  selectedCountryCode: string | null;
  isDetailsOpen: boolean;
  isErrorBannerVisible: boolean;
}

// UI slice: holds search/filter, selected country, panel open/close and error banner visibility.
// This keeps view state separate from API data and favourites state.
const initialState: UiState = {
  searchTerm: '',
  region: 'all',
  selectedCountryCode: null,
  isDetailsOpen: false,
  isErrorBannerVisible: true,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSearchTerm(state, action: PayloadAction<string>) {
      state.searchTerm = action.payload;
    },
    setRegion(state, action: PayloadAction<RegionFilter>) {
      state.region = action.payload;
    },
    openDetails(state, action: PayloadAction<{ countryCode: string }>) {
      state.selectedCountryCode = action.payload.countryCode;
      state.isDetailsOpen = true;
    },
    closeDetails(state) {
      state.isDetailsOpen = false;
      state.selectedCountryCode = null;
    },
    showErrorBanner(state) {
      state.isErrorBannerVisible = true;
    },
    hideErrorBanner(state) {
      state.isErrorBannerVisible = false;
    },
  },
});

export const {
  setSearchTerm,
  setRegion,
  openDetails,
  closeDetails,
  showErrorBanner,
  hideErrorBanner,
} = uiSlice.actions;

export const uiReducer = uiSlice.reducer;


