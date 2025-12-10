import React from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { renderHook, act } from '@testing-library/react';
import { useCountries } from './useCountries';
import { countriesReducer } from '../slice';
import { favouritesReducer } from '@features/favourites/slice';
import { uiReducer } from '@features/ui/slice';
import * as api from '@lib/api/restCountriesClient';

jest.mock('@lib/api/restCountriesClient');

const mockFetchAllCountries = api as jest.Mocked<typeof api>;

function createTestStore() {
  return configureStore({
    reducer: {
      countries: countriesReducer,
      favourites: favouritesReducer,
      ui: uiReducer,
    },
  });
}

function wrapperWithStore(store: ReturnType<typeof configureStore>) {
  // eslint-disable-next-line react/display-name
  return ({ children }: { children: React.ReactNode }) => (
    <Provider store={store}>{children}</Provider>
  );
}

describe('useCountries', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('fetches countries on first use and exposes loading state', async () => {
    mockFetchAllCountries.fetchAllCountries.mockResolvedValueOnce([
      {
        cca3: 'USA',
        name: { common: 'United States' },
        region: 'Americas',
        capital: ['Washington, D.C.'],
        population: 1,
        flags: {},
      },
    ] as any);

    const store = createTestStore();

    const { result } = renderHook(() => useCountries(), {
      wrapper: wrapperWithStore(store),
    });

    expect(result.current.loading).toBe(true);

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.loading).toBe(false);
    expect(store.getState().countries.items).toHaveLength(1);
  });

  it('exposes error when fetch fails', async () => {
    mockFetchAllCountries.fetchAllCountries.mockRejectedValueOnce(new Error('Network error'));
    const store = createTestStore();

    const { result } = renderHook(() => useCountries(), {
      wrapper: wrapperWithStore(store),
    });

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.error).toBe('Network error');
  });

  it('retry triggers another fetch', async () => {
    mockFetchAllCountries.fetchAllCountries
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce([] as any);

    const store = createTestStore();

    const { result } = renderHook(() => useCountries(), {
      wrapper: wrapperWithStore(store),
    });

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.error).toBe('Network error');

    await act(async () => {
      result.current.retry();
      await Promise.resolve();
    });

    expect(mockFetchAllCountries.fetchAllCountries).toHaveBeenCalledTimes(2);
  });
});


