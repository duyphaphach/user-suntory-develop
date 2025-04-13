import { all, put, takeEvery, takeLatest } from 'redux-saga/effects';
import { ResponseGenerator } from 'types';
import {
  getBurnRedeemHistorySuccess,
  getBurnRedeemHistoryStart,
  getListBurnRedeemStart,
  getListBurnRedeemSuccess,
  getBurnRedeemDetailStart,
  getBurnRedeemDetailSuccess,
} from './slice';
import { BURN_REDEEM_EVENT_KEY, BURN_REDEEM_STATUS } from '@common//constant/burn-redeem';
import { getBurnRedeemDetailApi, getBurnRedeemList, getBurnRedeemHistoryApi } from 'services/BurnRedeem';

function* getListBurnRedeemSaga(action: any): any {
  const { status } = action.payload;

  try {
    const res: ResponseGenerator = yield getBurnRedeemList(action.payload);

    if (res?.meta?.code === 0) {
      let key;

      switch (status) {
        case BURN_REDEEM_STATUS.COMING_SOON: {
          key = BURN_REDEEM_EVENT_KEY.COMING_SOON;
          break;
        }
        case BURN_REDEEM_STATUS.LIVE: {
          key = BURN_REDEEM_EVENT_KEY.LIVE;
          break;
        }
        case BURN_REDEEM_STATUS.ENDED: {
          key = BURN_REDEEM_EVENT_KEY.ENDED;
          break;
        }
      }

      yield put(getListBurnRedeemSuccess({ key, val: res.data }));
    }
  } catch (err) {}
}

function* getBurnRedeemDetailSaga(action: any): any {
  try {
    const response = yield getBurnRedeemDetailApi(action.payload);

    if (response?.meta?.code === 0) {
      yield put(getBurnRedeemDetailSuccess(response?.data));
    }
  } catch (e) {}
}

function* getBurnRedeemHistory(action: any): any {
  try {
    const response = yield getBurnRedeemHistoryApi(action.payload);
    if (response?.meta?.code === 0) {
      yield put(getBurnRedeemHistorySuccess(response?.data));
    }
  } catch (e) {}
}

function* watchBurnRedeemSaga() {
  yield all([
    takeEvery(getListBurnRedeemStart, getListBurnRedeemSaga),
    takeLatest(getBurnRedeemDetailStart, getBurnRedeemDetailSaga),
    takeLatest(getBurnRedeemHistoryStart, getBurnRedeemHistory),
  ]);
}

export default watchBurnRedeemSaga;
