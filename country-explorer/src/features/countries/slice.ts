import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { fetchAllCountries } from '@lib/api/restCountriesClient';
import type { CountriesState, Country } from './types';

const initialState: CountriesState = {
  items: [],
  loading: false,
  error: null,
  lastFetchedAt: null,
};

// I use an RTK thunk here so fetching, basic caching and error handling live in one predictable place.
export const loadCountries = createAsyncThunk<Country[], void, { state: { countries: CountriesState } }>(
  'countries/loadCountries',
  async () => {
    const countries = await fetchAllCountries();
    return countries;
  },
  {
    condition: (_, { getState }) => {
      const { loading, items } = getState().countries;
      if (loading || items.length > 0) {
        // simple caching: avoid re-fetching if already loaded
        return false;
      }
      return true;
    },
  },
);

const countriesSlice = createSlice({
  name: 'countries',
  initialState,
  reducers: {
    resetCountriesState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCountries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadCountries.fulfilled, (state, action: PayloadAction<Country[]>) => {
        state.loading = false;
        state.items = action.payload;
        state.lastFetchedAt = Date.now();
      })
      .addCase(loadCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Unknown error';
      });
  },
});

export const { resetCountriesState } = countriesSlice.actions;
export const countriesReducer = countriesSlice.reducer;


