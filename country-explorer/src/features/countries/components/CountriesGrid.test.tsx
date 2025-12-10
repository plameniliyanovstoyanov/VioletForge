import React from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { render, screen, fireEvent } from '@testing-library/react';
import { CountriesGrid } from './CountriesGrid';
import { countriesReducer } from '../slice';
import { favouritesReducer } from '@features/favourites/slice';
import { uiReducer } from '@features/ui/slice';

function renderWithStore(preloadedState?: any) {
  const store = configureStore({
    reducer: {
      countries: countriesReducer,
      favourites: favouritesReducer,
      ui: uiReducer,
    } as any,
    preloadedState,
  });

  return render(
    <Provider store={store}>
      <CountriesGrid />
    </Provider>,
  );
}

describe('CountriesGrid', () => {
  it('renders empty state when no countries', () => {
    renderWithStore({
      countries: { items: [], loading: false, error: null, lastFetchedAt: null },
      favourites: { entries: {} },
      ui: { searchTerm: '', region: 'all', selectedCountryCode: null, isDetailsOpen: false, isErrorBannerVisible: true },
    });

    expect(screen.getByText(/No countries match your filters/i)).toBeInTheDocument();
  });

  it('paginates countries and loads more on click', () => {
    const items = Array.from({ length: 25 }).map((_, index) => ({
      cca3: `C${index}`,
      name: { common: `Country ${index}` },
      region: 'Europe',
      population: 1,
      flags: {},
    }));

    renderWithStore({
      countries: { items, loading: false, error: null, lastFetchedAt: null },
      favourites: { entries: {} },
      ui: { searchTerm: '', region: 'all', selectedCountryCode: null, isDetailsOpen: false, isErrorBannerVisible: true },
    });

    // first page of 20
    expect(screen.getByText('Country 0')).toBeInTheDocument();
    expect(screen.getByText('Country 19')).toBeInTheDocument();
    expect(screen.queryByText('Country 20')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /load more/i }));

    expect(screen.getByText('Country 20')).toBeInTheDocument();
  });
});


