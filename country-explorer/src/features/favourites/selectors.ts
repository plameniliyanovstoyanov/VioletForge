import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@app/store';

const selectFavouritesState = (state: RootState) => state.favourites.entries;

export const makeSelectIsFavourite = () =>
  createSelector(
    [selectFavouritesState, (_: RootState, countryCode: string) => countryCode],
    (entries, countryCode) => Boolean(entries[countryCode]),
  );

export const makeSelectNoteForCountry = () =>
  createSelector(
    [selectFavouritesState, (_: RootState, countryCode: string) => countryCode],
    (entries, countryCode) => entries[countryCode]?.note ?? '',
  );


