import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@app/store';
import type { Country } from './types';

const selectCountries = (state: RootState) => state.countries.items;
const selectSearchTerm = (state: RootState) => state.ui.searchTerm;
const selectRegion = (state: RootState) => state.ui.region;
const selectSelectedCountryCode = (state: RootState) => state.ui.selectedCountryCode;

// I use memoized selectors so filtering stays fast and the grid does not rerender on every tiny change.
export const selectFilteredCountries = createSelector(
  [selectCountries, selectSearchTerm, selectRegion],
  (countries, searchTerm, region) => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return countries.filter((country: Country) => {
      const matchesRegion = region === 'all' || country.region === region;
      const matchesSearch =
        !normalizedSearch ||
        country.name.common.toLowerCase().includes(normalizedSearch);
      return matchesRegion && matchesSearch;
    });
  },
);

export const selectSelectedCountry = createSelector(
  [selectCountries, selectSelectedCountryCode],
  (countries, selectedCode) => {
    if (!selectedCode) return null;
    return countries.find((c) => c.cca3 === selectedCode) ?? null;
  },
);


