import { get } from 'lodash';
import { AppState } from 'redux/configStore';

export const selectBoxDetail = (urlCode: string) => (state: AppState) => get(state, ['BoxSlice', 'box', urlCode]);

export const selectEventDetail = (id: string) => (state: AppState) => get(state, ['BoxSlice', 'boxEvent', id]);

export const selectListMyBox = (state: AppState) => state.BoxSlice.listMyBox;

export const selectListBox = (state: AppState) => get(state, 'BoxSlice.listBox');

export const selectListBoxEvent = (state: AppState) => get(state, 'BoxSlice.listBoxEvent');
