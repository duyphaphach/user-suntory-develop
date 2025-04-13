import { put, takeLatest, all } from 'redux-saga/effects';
import { getListCoinApi } from 'services/Coin';
import { ResponseGenerator } from 'types';
import { getCoinRateSuccess, getListCoinStart, getListCoinSuccess } from './slice';

function* getListCoinSaga() {
  try {
    const listCoinRes: ResponseGenerator = yield getListCoinApi();
    if (listCoinRes?.meta?.code === 0) {
      const listCoin = listCoinRes?.data?.records || [];
      yield put(
        getListCoinSuccess(
          listCoin.map((item: any) => ({
            ...item,
            value: item.key,
          })),
        ),
      );
      const rateRes = listCoin.reduce((acc: any, cur: any) => ({ ...acc, [cur.key]: { usd: cur.exchangeRate } }), {});
      yield put(getCoinRateSuccess(rateRes));
    }
  } catch (e) {}
}

function* watchCoinSaga() {
  yield all([takeLatest(getListCoinStart, getListCoinSaga)]);
}

export default watchCoinSaga;
