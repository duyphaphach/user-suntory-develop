import { put, takeLatest } from 'redux-saga/effects';
import { getListActivityApi } from 'services/Activity';
import { getListActivityStart, getListActivitySuccess } from './slice';

function* getListActivitySaga(action: any): any {
  try {
    const response = yield getListActivityApi(action.payload);
    if (response?.meta?.code === 0) {
      yield put(getListActivitySuccess(response?.data));
    }
  } catch (e) {}
}

function* watchActivitySaga() {
  yield takeLatest(getListActivityStart, getListActivitySaga);
}

export default watchActivitySaga;
