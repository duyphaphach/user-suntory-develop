import { get } from 'lodash';
import { AppState } from 'redux/configStore';

export const selectCurrentSearchParam = (state: AppState) => state.CollectionSlice.currentSearchParam;
export const selectCurrentListNft = (state: AppState) => state.CollectionSlice.currentListNft;

export const selectCollectionDetail = (urlCode: string) => (state: AppState) =>
  get(state, ['CollectionSlice', 'collection', urlCode]);

export const selectCollectionSummary = (state: AppState) => get(state, ['CollectionSlice', 'collectionSummary']);
