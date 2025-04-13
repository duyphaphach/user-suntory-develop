import { put, takeLatest, call } from 'redux-saga/effects';

import { getAccountAPI, updateAccountAPI, skipUpdateAccountAPI } from 'services/Profile';
import {
  getAccountStart,
  getAccountSuccess,
  getAccountFailed,
  updateAccountStart,
  updateAccountSuccess,
  skipUpdateAccountStart,
  skipUpdateAccountSuccess,
} from './slice';

function* getMyAccount(action: any): any {
  try {
    const response = yield call(getAccountAPI);
    if (response?.meta?.code === 0) {
      yield put(getAccountSuccess(response));
    } else {
      yield put(getAccountFailed(response));
    }
  } catch (e) {
    yield put(getAccountFailed(e));
  }
}

function* updateMyAccount(action: any): any {
  const { data, callbackSuccess, callbackError } = action.payload;
  try {
    const response = yield call(() => updateAccountAPI(data));
    if (response?.meta?.code === 0) {
      callbackSuccess();
      yield put(updateAccountSuccess(response));
    } else {
      callbackError(response?.meta);
    }
  } catch (e) {
    callbackError();
  }
}

function* skipUpdateMyAccount(action: any): any {
  const { callbackSuccess } = action.payload;
  try {
    const response = yield call(skipUpdateAccountAPI);
    if (response?.meta?.code === 0) {
      yield put(skipUpdateAccountSuccess());
      callbackSuccess();
    }
  } catch (e) {}
}

function* watchProfile() {
  yield takeLatest(getAccountStart, getMyAccount);
  yield takeLatest(updateAccountStart, updateMyAccount);
  yield takeLatest(skipUpdateAccountStart, skipUpdateMyAccount);
}

export default watchProfile;
