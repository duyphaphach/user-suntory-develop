import { put, takeLatest, select, all } from 'redux-saga/effects';
import { selectChainId } from 'redux/preference/selector';
import { getCollectionDetailAPI, getCollectionSummaryApi } from 'services/collection';
import { ResponseGenerator } from 'types';
import {
  getCollectionDetailFailed,
  getCollectionDetailStart,
  getCollectionDetailSuccess,
  getCollectionSummaryStart,
  getCollectionSummarySuccess,
} from './slice';

function* getCollectionDetailSaga(action: any): any {
  const { host, id, urlCode } = action.payload;
  try {
    const response = yield getCollectionDetailAPI({ id, host, urlCode });

    if (response?.meta?.code === 0) {
      const { data } = response || {};
      yield put(getCollectionDetailSuccess({ urlCode: data?.urlCode, data }));
    } else {
      yield put(getCollectionDetailFailed({ urlCode }));
    }
  } catch (e) {
    yield put(getCollectionDetailFailed(e));
  }
}
function* getCollectionSummarySaga(action: any): any {
  try {
    const storeNetworkType: ResponseGenerator = yield select(selectChainId);
    const response = yield getCollectionSummaryApi(action.payload, storeNetworkType);
    if (response?.meta?.code === 0) {
      const { data } = response || {};
      yield put(getCollectionSummarySuccess(data));
    }
  } catch (e) {}
}

function* watchCollectionSaga() {
  yield all([
    takeLatest(getCollectionDetailStart, getCollectionDetailSaga),
    takeLatest(getCollectionSummaryStart, getCollectionSummarySaga),
  ]);
}

export default watchCollectionSaga;
