import type { RootState } from '@app/store';

export const selectSearchTerm = (state: RootState) => state.ui.searchTerm;
export const selectRegion = (state: RootState) => state.ui.region;
export const selectSelectedCountryCode = (state: RootState) => state.ui.selectedCountryCode;
export const selectIsDetailsOpen = (state: RootState) => state.ui.isDetailsOpen;
export const selectIsErrorBannerVisible = (state: RootState) => state.ui.isErrorBannerVisible;


