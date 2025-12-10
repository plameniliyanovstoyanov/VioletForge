import React, { lazy, Suspense } from 'react';
import { useCountries } from '@features/countries/hooks/useCountries';
import { CountriesGrid } from '@features/countries/components/CountriesGrid';
import { SearchBar } from '@features/ui/components/SearchBar';
import { RegionFilter } from '@features/ui/components/RegionFilter';
import { useAppSelector } from '@app/hooks';
import { selectIsDetailsOpen } from '@features/ui/selectors';
import { ErrorBanner } from '@features/ui/components/ErrorBanner';
import { Layout } from '@components/layout/Layout';

const CountryDetailsPanel = lazy(
  () => import('@features/countries/components/CountryDetailsPanel'),
);

export const App: React.FC = () => {
  const { loading, error } = useCountries();
  const isDetailsOpen = useAppSelector(selectIsDetailsOpen);

  return (
    <Layout>
      <header className="app-header">
        <h1>Country Explorer</h1>
        <p className="subtitle">Discover countries, star favourites, and add your notes.</p>
      </header>

      <ErrorBanner />

      <section className="controls">
        <SearchBar />
        <RegionFilter />
      </section>

      {loading && <div className="status-text">Loading countries...</div>}
      {!loading && error && (
        <div className="status-text status-text--error">Unable to load countries.</div>
      )}

      <CountriesGrid />

      {isDetailsOpen && (
        <Suspense fallback={<div className="details-panel__loading">Loading details...</div>}>
          <CountryDetailsPanel />
        </Suspense>
      )}
    </Layout>
  );
};


