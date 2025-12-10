import React from 'react';
import { useAppSelector } from '@app/hooks';
import { selectFilteredCountries } from '@features/countries/selectors';
import { CountryCard } from './CountryCard';

// I use a simple fixed page size here instead of virtualization to keep the logic easy to follow.
const PAGE_SIZE = 20;

export const CountriesGrid: React.FC = () => {
  const countries = useAppSelector(selectFilteredCountries);
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);

  React.useEffect(() => {
    // reset pagination when filters/search change
    setVisibleCount(PAGE_SIZE);
  }, [countries.length]);

  const canLoadMore = visibleCount < countries.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, countries.length));
  };

  if (!countries.length) {
    return <div className="status-text">No countries match your filters.</div>;
  }

  return (
    <>
      <div className="countries-grid">
        {countries.slice(0, visibleCount).map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
      {canLoadMore && (
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <button type="button" className="btn btn--primary" onClick={handleLoadMore}>
            Load more
          </button>
        </div>
      )}
    </>
  );
};


