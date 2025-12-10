import React, { ChangeEvent } from 'react';
import { useAppDispatch, useAppSelector } from '@app/hooks';
import { closeDetails } from '@features/ui/slice';
import { selectSelectedCountry } from '@features/countries/selectors';
import { makeSelectIsFavourite, makeSelectNoteForCountry } from '@features/favourites/selectors';
import { toggleFavourite, updateNote } from '@features/favourites/slice';

// I load this panel on demand and drive it from selectors so it stays consistent with the global state.
const CountryDetailsPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const country = useAppSelector(selectSelectedCountry);

  const selectIsFavourite = React.useMemo(() => makeSelectIsFavourite(), []);
  const selectNoteForCountry = React.useMemo(() => makeSelectNoteForCountry(), []);

  const isFavourite = useAppSelector((state) =>
    country ? selectIsFavourite(state, country.cca3) : false,
  );
  const note = useAppSelector((state) =>
    country ? selectNoteForCountry(state, country.cca3) : '',
  );

  if (!country) {
    return null;
  }

  const handleClose = () => {
    dispatch(closeDetails());
  };

  const handleToggleFavourite = () => {
    dispatch(toggleFavourite({ countryCode: country.cca3 }));
  };

  const handleNoteChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    dispatch(updateNote({ countryCode: country.cca3, note: event.target.value }));
  };

  const languages = country.languages ? Object.values(country.languages).join(', ') : '—';
  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((c) => (c.symbol ? `${c.name} (${c.symbol})` : c.name))
        .join(', ')
    : '—';

  return (
    <div className="details-panel-backdrop" role="dialog" aria-modal="true">
      <div className="details-panel">
        <div className="details-panel__header">
          <div>
            <h2 className="details-panel__title">{country.name.common}</h2>
            <div className="country-card__meta">
              {country.region} {country.capital?.[0] && `• Capital: ${country.capital[0]}`}
            </div>
          </div>
          <button type="button" className="btn btn--primary" onClick={handleClose}>
            Close
          </button>
        </div>

        <div className="details-panel__flag">
          <img src={country.flags.svg ?? country.flags.png} alt={country.flags.alt ?? ''} />
        </div>

        <section>
          <div className="details-panel__section-title">Overview</div>
          <ul className="details-list">
            <li>Population: {country.population.toLocaleString()}</li>
            <li>Languages: {languages}</li>
            <li>Currencies: {currencies}</li>
          </ul>
        </section>

        <section>
          <div className="details-panel__section-title">Favourite & note</div>
          <div className="favorite-toggle-row">
            <button
              type="button"
              className={`favorite-toggle ${isFavourite ? '' : 'favorite-toggle--inactive'}`}
              onClick={handleToggleFavourite}
            >
              <span className="favorite-toggle__icon">{isFavourite ? '★' : '☆'}</span>
              <span>{isFavourite ? 'Starred' : 'Star this country'}</span>
            </button>
          </div>
          <textarea
            className="note-textarea"
            placeholder="Add a short personal note for this country..."
            value={note}
            onChange={handleNoteChange}
          />
        </section>
      </div>
    </div>
  );
};

export default CountryDetailsPanel;


