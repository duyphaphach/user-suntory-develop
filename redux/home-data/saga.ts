import { all, takeEvery } from 'redux-saga/effects';
import { getBlogListApi } from 'services/Blog';
import { getListCollectionApi } from 'services/collection';
import { getCategoryApi, getHighlightItem, getProductList } from 'services/Layout';
import { ResponseGenerator } from 'types';
import { getBlogData, getCategoryData, getCollectionData, getHighlightData, getProductData } from './slice';

function* getHighlightDataSaga({ payload }: any): any {
  const { params, callback } = payload || {};
  const { objectIds } = params;
  try {
    const res: ResponseGenerator = yield getHighlightItem({ objectIds });
    if (callback) {
      callback(res);
    }
  } catch (err) {
    if (callback) {
      callback(null);
    }
  }
}

function* getProductDataSaga({ payload }: any): any {
  const { params, callback } = payload || {};

  try {
    const res: ResponseGenerator = yield getProductList({ ...params });
    if (callback) {
      callback(res);
    }
  } catch (err) {
    if (callback) {
      callback(null);
    }
  }
}

function* getCategoryDataSaga({ payload }: any): any {
  const { params, callback } = payload || {};

  try {
    const res: ResponseGenerator = yield getCategoryApi({ ...params });
    if (callback) {
      callback(res);
    }
  } catch (err) {
    if (callback) {
      callback(null);
    }
  }
}

function* getCollectionDataSaga({ payload }: any): any {
  const { params, callback } = payload || {};

  try {
    const res: ResponseGenerator = yield getListCollectionApi({ ...params });
    if (callback) {
      callback(res);
    }
  } catch (err) {
    if (callback) {
      callback(null);
    }
  }
}

function* getBlogDataSaga({ payload }: any): any {
  const { params, callback } = payload || {};

  try {
    const res: ResponseGenerator = yield getBlogListApi({ ...params });
    if (callback) {
      callback(res);
    }
  } catch (err) {
    if (callback) {
      callback(null);
    }
  }
}

function* watchHomeDataSaga() {
  yield all([
    takeEvery(getHighlightData, getHighlightDataSaga),
    takeEvery(getProductData, getProductDataSaga),
    takeEvery(getCategoryData, getCategoryDataSaga),
    takeEvery(getCollectionData, getCollectionDataSaga),
    takeEvery(getBlogData, getBlogDataSaga),
  ]);
}

export default watchHomeDataSaga;
