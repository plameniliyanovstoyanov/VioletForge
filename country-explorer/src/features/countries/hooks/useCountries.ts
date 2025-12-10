import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@app/hooks';
import { loadCountries } from '@features/countries/slice';

// I keep all fetch and retry logic in this hook so the rest of the app can stay dumb and declarative.
export function useCountries() {
  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.countries.loading);
  const error = useAppSelector((state) => state.countries.error);

  useEffect(() => {
    dispatch(loadCountries());
  }, [dispatch]);

  const retry = () => {
    dispatch(loadCountries());
  };

  return {
    loading,
    error,
    retry,
  };
}


