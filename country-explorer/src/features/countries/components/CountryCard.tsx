import React from 'react';
import type { Country } from '@features/countries/types';
import { useAppDispatch, useAppSelector } from '@app/hooks';
import { openDetails } from '@features/ui/slice';
import { toggleFavourite } from '@features/favourites/slice';
import { makeSelectIsFavourite } from '@features/favourites/selectors';

interface CountryCardProps {
  country: Country;
}

export const CountryCard: React.FC<CountryCardProps> = ({ country }) => {
  const dispatch = useAppDispatch();
  const selectIsFavourite = React.useMemo(() => makeSelectIsFavourite(), []);
  const isFavourite = useAppSelector((state) => selectIsFavourite(state, country.cca3));

  const onOpenDetails = () => {
    dispatch(openDetails({ countryCode: country.cca3 }));
  };

  const onToggleFavourite = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    dispatch(toggleFavourite({ countryCode: country.cca3 }));
  };

  return (
    <article className="country-card" onClick={onOpenDetails}>
      <div className="country-card__flag">
        <img src={country.flags.png ?? country.flags.svg} alt={country.flags.alt ?? ''} />
      </div>

      <div className="country-card__header">
        <div>
          <div className="country-card__title">{country.name.common}</div>
          <div className="country-card__meta">
            {country.capital?.[0] && <span>{country.capital[0]}</span>}
          </div>
        </div>
      </div>

      <div className="country-card__footer">
        <span className="badge">{country.region || 'Unknown'}</span>
        <button
          type="button"
          aria-label={isFavourite ? 'Unstar country' : 'Star country'}
          className={`favorite-toggle ${isFavourite ? '' : 'favorite-toggle--inactive'}`}
          onClick={onToggleFavourite}
        >
          <span className="favorite-toggle__icon">{isFavourite ? '★' : '☆'}</span>
        </button>
      </div>
    </article>
  );
};


