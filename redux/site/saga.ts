import { all, put, takeLatest } from 'redux-saga/effects';
import { getPageAPI } from 'services/Site';
import { ResponseGenerator } from 'types';
import { getPageStart, getPageSuccess } from './slice';

function* getPageSaga(action: any): any {
  try {
    const res: ResponseGenerator = yield getPageAPI(action.payload);
    if (res?.meta?.code === 0) {
      yield put(getPageSuccess(res.data));
    } else {
    }
  } catch (err) {
    // yield put(failure(err));
  }
}

function* watchSite() {
  yield all([takeLatest(getPageStart, getPageSaga)]);
}

export default watchSite;
