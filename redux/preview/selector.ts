import { AppState } from 'redux/configStore';

export const selectPreviewMode: any = (state: AppState) => state.PreviewSlice?.previewMode;
