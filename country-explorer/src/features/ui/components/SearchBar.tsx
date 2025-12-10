import React, { ChangeEvent } from 'react';
import { useAppDispatch, useAppSelector } from '@app/hooks';
import { setSearchTerm } from '@features/ui/slice';
import { selectSearchTerm } from '@features/ui/selectors';

export const SearchBar: React.FC = () => {
  const dispatch = useAppDispatch();
  
  const searchTerm = useAppSelector(selectSearchTerm);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchTerm(event.target.value));
  };

  return (
    <input
      className="search-input"
      type="search"
      placeholder="Search by country name..."
      value={searchTerm}
      onChange={handleChange}
      aria-label="Search countries"
    />
  );
};


