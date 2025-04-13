import { put, takeLatest, all, call } from 'redux-saga/effects';
import { getMaintainModeApi } from 'services/Maintain';
import { ResponseGenerator } from 'types';
import { getMaintainModeFailed, getMaintainModeStart, getMaintainModeSuccess } from './slice';

function* getMaintainModeSaga() {
  try {
    const response: ResponseGenerator = yield call(getMaintainModeApi);

    if (response?.meta?.code === 0) {
      yield put(getMaintainModeSuccess(!!response?.data?.mode));
    } else {
      yield put(getMaintainModeFailed());
    }
  } catch {
    yield put(getMaintainModeFailed());
  }
}

function* watchMaintainSaga() {
  yield all([takeLatest(getMaintainModeStart, getMaintainModeSaga)]);
}

export default watchMaintainSaga;
