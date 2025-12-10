import React from 'react';
import { useAppDispatch, useAppSelector } from '@app/hooks';
import { loadCountries } from '@features/countries/slice';
import { selectIsErrorBannerVisible } from '@features/ui/selectors';
import { hideErrorBanner } from '@features/ui/slice';

export const ErrorBanner: React.FC = () => {
  const dispatch = useAppDispatch();
  const error = useAppSelector((state) => state.countries.error);
  const isVisible = useAppSelector(selectIsErrorBannerVisible);

  if (!error || !isVisible) {
    return null;
  }

  const handleRetry = () => {
    dispatch(loadCountries());
  };

  const handleDismiss = () => {
    dispatch(hideErrorBanner());
  };

  return (
    <div className="error-banner" role="alert">
      <span>Something went wrong while fetching countries.</span>
      <div className="error-banner__actions">
        <button type="button" className="btn btn--ghost" onClick={handleDismiss}>
          Dismiss
        </button>
        <button type="button" className="btn btn--primary" onClick={handleRetry}>
          Retry
        </button>
      </div>
    </div>
  );
};


