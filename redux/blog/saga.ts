import { put, takeLatest, all, select } from 'redux-saga/effects';
import { selectStoreDomain } from 'redux/preference/selector';
import { getBlogApi, getBlogCategoryApi, getBlogListApi } from 'services/Blog';
import { ResponseGenerator } from 'types';
import {
  getBlogCategoryStart,
  getBlogCategorySuccess,
  getBlogDetailStart,
  getBlogDetailSuccess,
  getBlogHighlightStart,
  getBlogHighlightSuccess,
  getListBlogStart,
  getListBlogSuccess,
} from './slice';

function* getListBlogSaga(action: any): any {
  const host: ResponseGenerator = yield select(selectStoreDomain);
  try {
    const response = yield getBlogListApi({ ...action.payload, host });
    if (response?.meta?.code === 0) {
      yield put(getListBlogSuccess(response?.data));
    }
  } catch (e) {}
}

function* getBlogDetailSaga(action: any): any {
  try {
    const response = yield getBlogApi(action.payload);
    if (response?.meta?.code === 0) {
      yield put(getBlogDetailSuccess(response?.data));
    }
  } catch (e) {}
}

function* getBlogHighlightSaga(action: any): any {
  const host: ResponseGenerator = yield select(selectStoreDomain);
  try {
    const response = yield getBlogListApi({ ...action.payload, host });
    if (response?.meta?.code === 0) {
      yield put(getBlogHighlightSuccess(response?.data));
    }
  } catch (e) {}
}

function* getBlogCategorySaga(action: any): any {
  const host: ResponseGenerator = yield select(selectStoreDomain);
  try {
    const response = yield getBlogCategoryApi({ ...action.payload, host });
    if (response?.meta?.code === 0) {
      yield put(getBlogCategorySuccess(response?.data));
    }
  } catch (e) {}
}

function* watchBlogSaga() {
  yield all([
    takeLatest(getListBlogStart, getListBlogSaga),
    takeLatest(getBlogDetailStart, getBlogDetailSaga),
    takeLatest(getBlogHighlightStart, getBlogHighlightSaga),
    takeLatest(getBlogCategoryStart, getBlogCategorySaga),
  ]);
}

export default watchBlogSaga;
