import React from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { render, screen, fireEvent } from '@testing-library/react';
import { ErrorBanner } from './ErrorBanner';
import { countriesReducer } from '@features/countries/slice';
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

  return {
    store,
    ...render(
      <Provider store={store}>
        <ErrorBanner />
      </Provider>,
    ),
  };
}

describe('ErrorBanner', () => {
  it('renders when there is an error and banner is visible', () => {
    renderWithStore({
      countries: { items: [], loading: false, error: 'Boom', lastFetchedAt: null },
      favourites: { entries: {} },
      ui: {
        searchTerm: '',
        region: 'all',
        selectedCountryCode: null,
        isDetailsOpen: false,
        isErrorBannerVisible: true,
      },
    });

    expect(
      screen.getByText(/Something went wrong while fetching countries/i),
    ).toBeInTheDocument();
  });

  it('hides when dismissed', () => {
    const { store } = renderWithStore({
      countries: { items: [], loading: false, error: 'Boom', lastFetchedAt: null },
      favourites: { entries: {} },
      ui: {
        searchTerm: '',
        region: 'all',
        selectedCountryCode: null,
        isDetailsOpen: false,
        isErrorBannerVisible: true,
      },
    });

    fireEvent.click(screen.getByRole('button', { name: /dismiss/i }));

    const state = store.getState();
    expect(state.ui.isErrorBannerVisible).toBe(false);
  });
});


