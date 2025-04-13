import { AIRDROP_EVENT_KEY, AIRDROP_EVENT_STATUS } from '@common//constant/airdrop';
import { all, put, takeEvery, takeLatest } from 'redux-saga/effects';
import { getAirdropEventDetailApi, getAirdropDetailApi, getListAirdropHistoryApi } from 'services/Airdrop';
import { ResponseGenerator } from 'types';
import {
  getListAirdropEventStart,
  getListAirdropEventSuccess,
  getAirdropDetailStart,
  getAirdropDetailSuccess,
  getListAirdropHistorySuccess,
  getListAirdropHistoryStart,
} from './slice';

function* getListAirdropEvent(action: any): any {
  const { status } = action.payload;
  try {
    const res: ResponseGenerator = yield getAirdropEventDetailApi(action.payload);
    if (res?.meta?.code === 0) {
      let key;
      switch (status) {
        case AIRDROP_EVENT_STATUS.COMING_SOON: {
          key = AIRDROP_EVENT_KEY.COMING_SOON;
          break;
        }
        case AIRDROP_EVENT_STATUS.LIVE: {
          key = AIRDROP_EVENT_KEY.LIVE;
          break;
        }
        case AIRDROP_EVENT_STATUS.ENDED: {
          key = AIRDROP_EVENT_KEY.ENDED;
          break;
        }
      }
      yield put(getListAirdropEventSuccess({ key: key, val: res.data }));
    }
  } catch (err) {}
}

function* getAirdropDetailSaga(action: any): any {
  try {
    const response = yield getAirdropDetailApi(action.payload);
    if (response?.meta?.code === 0) {
      yield put(getAirdropDetailSuccess(response?.data));
    }
  } catch (e) {}
}

function* getListAirdropHistory(action: any): any {
  try {
    const response = yield getListAirdropHistoryApi(action.payload);
    if (response?.meta?.code === 0) {
      yield put(getListAirdropHistorySuccess(response?.data));
    }
  } catch (e) {}
}

function* watchAirdropSaga() {
  yield all([
    takeEvery(getListAirdropEventStart, getListAirdropEvent),
    takeLatest(getAirdropDetailStart, getAirdropDetailSaga),
    takeLatest(getListAirdropHistoryStart, getListAirdropHistory),
  ]);
}

export default watchAirdropSaga;
