import type { Country } from '@features/countries/types';

const BASE_URL = 'https://restcountries.com/v3.1';

export async function fetchAllCountries(): Promise<Country[]> {
  // The task mentions /v3.1/all, but the API now requires explicit fields.
  // I added only the fields I actually use to avoid 400 errors and keep the payload small.
  const url = `${BASE_URL}/all?fields=cca3,name,flags,region,capital,population,languages,currencies`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch countries: ${response.status}`);
  }

  const data = (await response.json()) as Country[];
  return data;
}


