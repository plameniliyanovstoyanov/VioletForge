import { configureStore } from '@reduxjs/toolkit';
import { countriesReducer } from '@features/countries/slice';
import { favouritesReducer } from '@features/favourites/slice';
import { uiReducer } from '@features/ui/slice';

export const store = configureStore({
  reducer: {
    countries: countriesReducer,
    favourites: favouritesReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


