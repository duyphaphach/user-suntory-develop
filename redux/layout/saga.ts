import { put, takeLatest } from 'redux-saga/effects';
import { getAddressApi, getLanguageApi } from 'services/Layout';

import { getConfigAddress, getConfigAddressSuccess, getCurrentLanguageStart, getCurrentLanguageSuccess } from './slice';

function* getConfigAddressData(): any {
  try {
    const response = yield getAddressApi();
    const addressVal = response?.data?.reduce((current: any, item: any) => {
      current[item.key] = item.value;
      return current;
    }, {});

    // const addressVal = keyBy(response?.data, 'key');
    if (response?.meta?.code === 0) {
      yield put(getConfigAddressSuccess(addressVal));
    }
  } catch (e) {
    // yield put(getNFTDetailFailed(e));
  }
}

function* getCurrentLanguageSaga(action: any): any {
  try {
    const response = yield getLanguageApi(action.payload);

    if (response?.meta?.code === 0) {
      yield put(getCurrentLanguageSuccess(response.data));
    }
  } catch (e) {}
}

function* watchLayout(): any {
  yield takeLatest(getConfigAddress, getConfigAddressData);
  yield takeLatest(getCurrentLanguageStart, getCurrentLanguageSaga);
}

export default watchLayout;
