import { AppState } from 'redux/configStore';

export const selectMaintainMode = (state: AppState) => state?.MaintainSlice || {};
