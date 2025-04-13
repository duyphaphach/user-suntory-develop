import { get } from 'lodash';
import { AppState } from 'redux/configStore';

export const selectListActivity = (state: AppState) => get(state, ['ActivitySlice', 'activity']);
