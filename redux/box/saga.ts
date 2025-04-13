import { all, call, put, takeLatest } from 'redux-saga/effects';
import { getBoxDetailAPI, getBoxEventDetailApi, getListBoxApi, getListBoxEventApi, myBoxApi } from 'services/box';
import { ResponseGenerator } from 'types';
import {
  getBoxDetailFailed,
  getBoxDetailStart,
  getBoxDetailSuccess,
  getBoxEventDetailStart,
  getBoxEventDetailSuccess,
  getBoxEventDetailFailed,
  getListBoxStart,
  getListBoxSuccess,
  getMyBoxStart,
  getMyBoxSuccess,
  getListBoxEventStart,
  getListBoxEventSuccess,
} from './slice';

function* getBoxDetailSaga(action: any): any {
  const { host, id, urlCode } = action.payload;
  try {
    const response = yield call(getBoxDetailAPI, { id, host, urlCode });
    if (response?.meta?.code === 0) {
      const { data } = response;
      yield put(getBoxDetailSuccess({ urlCode: data?.urlCode, data }));
    } else {
      yield put(getBoxDetailFailed({ urlCode }));
    }
  } catch (e) {
    yield put(getBoxDetailFailed(e));
  }
}

function* getEventDetailSaga(action: any): any {
  const { id } = action.payload;
  try {
    const response = yield call(getBoxEventDetailApi, { id });
    if (response?.meta?.code === 0) {
      const { data } = response;
      yield put(getBoxEventDetailSuccess({ id, data }));
    } else {
      yield put(getBoxEventDetailFailed({ id }));
    }
  } catch (e) {
    yield put(getBoxEventDetailFailed(e));
  }
}

function* getListBoxSaga({ payload: { limit, statusFilter } }: any) {
  try {
    const response: ResponseGenerator = yield getListBoxApi({
      limit,
      offset: 0,
      eventStatus: statusFilter,
    });
    if (response?.meta?.code === 0) {
      yield put(getListBoxSuccess(response?.data));
    }
  } catch (e) {}
}

function* getListBoxEventSaga({ payload: { limit, statusFilter } }: any) {
  try {
    const response: ResponseGenerator = yield getListBoxEventApi({
      limit,
      offset: 0,
      eventStatus: statusFilter,
    });
    if (response?.meta?.code === 0) {
      yield put(getListBoxEventSuccess(response?.data));
    }
  } catch (e) {}
}

function* getMyBoxSaga(action: any): any {
  const { limit } = action?.payload || {};

  try {
    const response = yield myBoxApi({ ...action?.payload });
    if (response?.meta?.code === 0) {
      const { total } = response?.data || {};

      yield put(
        getMyBoxSuccess({
          ...response?.data,
          searchLimit: limit,
          total,
        }),
      );
    }
  } catch (e) {
    console.log('e', e);
  }
}

function* watchBox() {
  yield all([
    takeLatest(getBoxDetailStart, getBoxDetailSaga),
    takeLatest(getListBoxStart, getListBoxSaga),
    takeLatest(getMyBoxStart, getMyBoxSaga),
    takeLatest(getBoxEventDetailStart, getEventDetailSaga),
    takeLatest(getListBoxEventStart, getListBoxEventSaga),
  ]);
}

export default watchBox;
