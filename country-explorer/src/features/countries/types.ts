export interface Country {
  cca3: string;
  name: {
    common: string;
  };
  region: string;
  capital?: string[];
  population: number;
  flags: {
    png?: string;
    svg?: string;
    alt?: string;
  };
  languages?: Record<string, string>;
  currencies?: Record<
    string,
    {
      name: string;
      symbol?: string;
    }
  >;
}

export interface CountriesState {
  items: Country[];
  loading: boolean;
  error: string | null;
  lastFetchedAt: number | null;
}


