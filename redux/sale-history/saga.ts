import { put, takeLatest, select } from 'redux-saga/effects';

import { getSaleHistoryApi } from 'services/SaleHistory';
import { getSaleHistoryStart, getSaleHistorySuccess } from './slice';

function* getSaleHistory(action: any): any {
  const { params, pathname, loadmore } = action.payload;
  const saleHistory = yield select((state) => state.SaleHistorySlice.saleHistory);
  try {
    const response = yield getSaleHistoryApi(params);

    if (response?.meta?.code === 0) {
      const values = { ...response.data };
      const { records } = values;
      if (pathname?.includes('/nft') && saleHistory.length) {
        values.records = saleHistory;
      }

      if (loadmore) {
        values.records = [...saleHistory, ...records];
      }

      yield put(getSaleHistorySuccess(values));
    } else {
      // yield put(getAccountFailed(response));
    }
  } catch (e) {
    // yield put(getAccountFailed(e));
  }
}

function* watchSaleHistory() {
  yield takeLatest(getSaleHistoryStart, getSaleHistory);
}

export default watchSaleHistory;
