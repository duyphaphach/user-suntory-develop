import { put, takeLatest } from 'redux-saga/effects';
import { loginStart, loginSuccess } from './slice';
import { postLogInApi } from 'services/Authentication';
import { ResponseGenerator } from 'types';

function* postLogIn(action: any): any {
  try {
    const res: ResponseGenerator = yield postLogInApi(action.payload);
    if (res?.meta?.code === 0) {
      yield put(loginSuccess(res.data));
    } else {
    }
  } catch (err) {
    // yield put(loginStart());
  }
}

function* watchTestSaga() {
  yield takeLatest(loginStart, postLogIn);
}

export default watchTestSaga;
