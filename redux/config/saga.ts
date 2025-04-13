import { all, put, takeLatest } from 'redux-saga/effects';
import { getConfigStart, getConfigSuccess, getConfigFailed, getRawConfigStart } from './slice';
import { getConfigApi, getRawConfigApi } from 'services/Config';
import { ResponseGenerator } from 'types';
import defaultConfig from './defaultConfig';
import showMessage from '@components//Message';
import { TYPE_OF_ANT_DESIGN } from '@common//constant';

export function* getConfig(action: any): any {
  const { host } = action.payload;
  try {
    const res: ResponseGenerator = yield getConfigApi({ host });

    if (res?.meta?.code === 0) {
      const { user, ...rest } = res.data;
      yield put(getConfigSuccess({ store: user, ...rest }));
    } else {
      yield put(getConfigFailed({ store: defaultConfig }));
    }
  } catch (err) {
    yield put(getConfigFailed({ store: defaultConfig }));
  }
}

export function* getRawConfig(action: any): any {
  const { previewThemeId, host } = action.payload;

  try {
    const res: ResponseGenerator = yield getRawConfigApi({ host, themeId: previewThemeId });

    if (res?.meta?.code === 0) {
      const { user, ...rest } = res.data;

      yield put(getConfigSuccess({ store: user, ...rest }));
    } else {
      yield put(getConfigFailed({ store: defaultConfig }));
    }
  } catch (err) {
    yield put(getConfigFailed({ store: defaultConfig }));
  }
}

function* watchConfigSaga(): any {
  yield all([takeLatest(getConfigStart, getConfig)]);
  yield all([takeLatest(getRawConfigStart, getRawConfig)]);
}

export default watchConfigSaga;
