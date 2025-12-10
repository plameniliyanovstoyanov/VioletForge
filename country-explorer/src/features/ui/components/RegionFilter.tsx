import React, { ChangeEvent } from 'react';
import { useAppDispatch, useAppSelector } from '@app/hooks';
import { setRegion, type RegionFilter as RegionFilterType } from '@features/ui/slice';
import { selectRegion } from '@features/ui/selectors';

const REGION_OPTIONS: RegionFilterType[] = ['all', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export const RegionFilter: React.FC = () => {
  const dispatch = useAppDispatch();
  const region = useAppSelector(selectRegion);

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    dispatch(setRegion(event.target.value as RegionFilterType));
  };

  return (
    <select
      className="select-input"
      value={region}
      onChange={handleChange}
      aria-label="Filter by region"
    >
      {REGION_OPTIONS.map((option) => (
        <option key={option} value={option}>
          {option === 'all' ? 'All regions' : option}
        </option>
      ))}
    </select>
  );
};


