import { all, put, takeLatest, select } from 'redux-saga/effects';
import { postFilterApi, getCategoryApi } from 'services/Discover';
import { ResponseGenerator } from 'types';
import { filterStart, filterSuccess, categoryStart, categorySuccess } from './slice';

function* postFilter(action: any): any {
  const { params, pathname, loadmore } = action.payload;
  const filterData = yield select((state) => state.DiscoverSlice.filterData);
  try {
    const res: ResponseGenerator = yield postFilterApi(params);
    if (res?.meta?.code === 0) {
      const values = { ...res.data };
      const { records } = values;
      if (pathname?.includes('/nft') && filterData.length) {
        values.records = filterData;
      }
      if (loadmore) {
        values.records = [...filterData, ...records];
      }
      yield put(filterSuccess(values));
    } else {
    }
  } catch (err) {
    // yield put(failure(err));
  }
}

function* getCategory(action: any): any {
  try {
    const res: ResponseGenerator = yield getCategoryApi();
    if (res?.meta?.code === 0) {
      yield put(categorySuccess(res.data));
    } else {
    }
  } catch (err) {
    // yield put(failure(err));
  }
}

function* watchDiscoverSaga() {
  yield all([takeLatest(filterStart, postFilter), takeLatest(categoryStart, getCategory)]);
}

export default watchDiscoverSaga;
