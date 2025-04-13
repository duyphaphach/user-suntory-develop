import { AIRDROP_EVENT_STATUS } from './../../common/constant/airdrop';
import { getAirdropListApi } from 'services/Airdrop';
import { all, put, select, takeLatest } from 'redux-saga/effects';
import { getListBoxApi, getListBoxEventApi } from 'services/box';
import { getListCollectionApi } from 'services/collection';
import { postFilterApi } from 'services/Discover';
import { ResponseGenerator } from 'types';
import {
  searchAirdropEventStart,
  searchBoxEventStart,
  searchBurnRedeemEventStart,
  searchCollectionStart,
  searchMysteryBoxStart,
  searchStart,
  searchSuccess,
} from './slice';
import { SELL_STATUS } from '@common//constant';
import { AUCTION_EVENT_STATUS } from '@common//constant/auction';
import { checkHasData } from 'utils';
import { getBurnRedeemList } from 'services/BurnRedeem';

function* getSearch(action: any): any {
  const { params, loadmore } = action.payload;
  const status = params.status;
  const statusFilter = checkHasData(status) ? status : SELL_STATUS.ALL;
  const filterData = yield select((state) => state.SearchSlice.searchData);
  try {
    const res: ResponseGenerator = yield postFilterApi({ ...params, status: statusFilter });
    if (res?.meta?.code === 0) {
      const values = { ...res.data };
      const { records } = values;
      if (loadmore) {
        values.records = [...filterData, ...records];
      }
      yield put(searchSuccess(values));
    }
  } catch (err) {
    // yield put(failure(err));
  }
}

function* searchMysteryBoxSaga(action: any): any {
  const { params, loadmore } = action.payload;
  const status = params.status;
  // if status is undefined > set to get All
  const statusFilter = checkHasData(status) ? status : AUCTION_EVENT_STATUS.ALL;
  const filterData = yield select((state) => state.SearchSlice.searchData);
  try {
    const res: ResponseGenerator = yield getListBoxApi({ ...params, eventStatus: statusFilter, status: undefined });
    if (res?.meta?.code === 0) {
      const { data, total } = res.data;
      let list;
      if (loadmore) {
        list = [...filterData, ...data];
      }
      yield put(searchSuccess({ records: list || data, total }));
    }
  } catch (err) {
    // yield put(failure(err));
  }
}

function* searchBoxEventSaga(action: any): any {
  const { params, loadmore } = action.payload;
  const status = params.status;
  // if status is undefined > set to get All
  const statusFilter = checkHasData(status) ? status : AUCTION_EVENT_STATUS.ALL;
  const filterData = yield select((state) => state.SearchSlice.searchData);
  try {
    const res: ResponseGenerator = yield getListBoxEventApi({
      ...params,
      eventStatus: statusFilter,
      status: undefined, // remove status from query
    });
    if (res?.meta?.code === 0) {
      const { data, total } = res.data;
      let list;
      if (loadmore) {
        list = [...filterData, ...data];
      }
      yield put(searchSuccess({ records: list || data, total }));
    }
  } catch (err) {
    // yield put(failure(err));
  }
}

function* searchCollectionSaga(action: any): any {
  const { params, loadmore } = action.payload;
  const { status, ...newParams } = params;
  const filterData = yield select((state) => state.SearchSlice.searchData);
  try {
    const res: ResponseGenerator = yield getListCollectionApi(newParams);
    if (res?.meta?.code === 0) {
      const values = { ...res.data };
      const { records } = values;
      if (loadmore) {
        values.records = [...filterData, ...records];
      }
      yield put(searchSuccess(values));
    } else {
    }
  } catch (err) {
    // yield put(failure(err));
  }
}

function* searchAirdropEventSaga(action: any): any {
  const { params, loadmore } = action.payload;
  const status = params.status;
  // if status is undefined > set to get All
  const statusFilter = checkHasData(status) ? status : AIRDROP_EVENT_STATUS.ALL;
  const filterData = yield select((state) => state.SearchSlice.searchData);
  try {
    const res: ResponseGenerator = yield getAirdropListApi({ ...params, status: statusFilter });
    if (res?.meta?.code === 0) {
      const { data, total } = res.data;
      let list;
      if (loadmore) {
        list = [...filterData, ...data];
      }
      yield put(searchSuccess({ records: list || data, total }));
    }
  } catch (err) {
    // yield put(failure(err));
  }
}

function* searchBurnRedeemEventSaga(action: any): any {
  const { params, loadmore } = action.payload;
  const status = params.status;
  // if status is undefined > set to get All
  const statusFilter = checkHasData(status) ? status : AIRDROP_EVENT_STATUS.ALL;
  const filterData = yield select((state) => state.SearchSlice.searchData);
  try {
    const res: ResponseGenerator = yield getBurnRedeemList({ ...params, status: statusFilter });
    if (res?.meta?.code === 0) {
      const { data, total } = res.data;
      let list;
      if (loadmore) {
        list = [...filterData, ...data];
      }
      yield put(searchSuccess({ records: list || data, total }));
    }
  } catch (err) {
    // yield put(failure(err));
  }
}

function* watchSearchSaga() {
  yield all([
    takeLatest(searchStart, getSearch),
    takeLatest(searchCollectionStart, searchCollectionSaga),
    takeLatest(searchMysteryBoxStart, searchMysteryBoxSaga),
    takeLatest(searchBoxEventStart, searchBoxEventSaga),
    takeLatest(searchAirdropEventStart, searchAirdropEventSaga),
    takeLatest(searchBurnRedeemEventStart, searchBurnRedeemEventSaga),
  ]);
}

export default watchSearchSaga;
