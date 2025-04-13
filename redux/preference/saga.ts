import { HTTP_RESPONSE, ROLE, STORE_STATUS, TYPE_OF_ANT_DESIGN } from '@common//constant';
import showMessage from '@components//Message';
import { isNil } from 'lodash';
import { call, put, takeLatest } from 'redux-saga/effects';
import { addSubscribeEmailApi, getStoreInfoApi, verifyPasswordApi } from 'services/Config';
import { ResponseGenerator } from 'types';

import {
  addSubscribeEmailStart,
  getCloseStoreStatusSuccess,
  getPreferenceFailed,
  getPreferenceSuccess,
  getStoreInfoFailed,
  getStoreInfoStart,
  getStoreInfoSuccess,
  setCurrentPassword,
  setStorePublishButton,
  verifyPassword,
} from './slice';

function* getStoreInfoSaga({ payload }: any): any {
  const { query, host, callbackSuccess } = payload || {};
  console.log('🚀 ~ function*getStoreInfoSaga ~ host:', host);

  try {
    const res: ResponseGenerator = yield getStoreInfoApi(host);
    //Store is close
    if (res?.meta?.statusCode === HTTP_RESPONSE.ERROR_CODE_404 && res?.data?.status === STORE_STATUS.PENDING) {
      yield put(getCloseStoreStatusSuccess(true));
      return;
    }
    console.log('res?.datares?.data', res?.data);

    if (res?.meta?.code === 0) {
      const {
        title,
        metaDescription,
        socialImageUrl,
        name,
        faviconImageUrl,
        publish: status,
        messageForVisitors: message,
        defaultTheme = null,
        themeType = null,
        themeColor = null,
        disabledSwitchMode = true,
        hideActivity,
        betaFeature,
        showMysteryBox,
        showAirdropNft,
      } = res?.data;
      console.log('res?.datares?.data', res?.data?.domain);
      yield put(
        getStoreInfoSuccess({
          ...res?.data,
          title: title || '',
          metaDescription: metaDescription || '',
          socialImageUrl: socialImageUrl || '',
          name: name || '',
          faviconImageUrl: faviconImageUrl || '',
          defaultTheme,
          themeType,
          themeColor,
          disabledSwitchMode,
          hideActivity: hideActivity || false,
          showMysteryBox: !!showMysteryBox,
          showAirdropNft: !!showAirdropNft,
          betaFeature: betaFeature || {},
        }),
      );
      yield put(
        getPreferenceSuccess({
          publishStatus: {
            status: status ?? true,
            message: message || '',
            name: name || '',
          },
        }),
      );
      if (!status) {
        yield call(verifyPasswordSaga, { payload: { query, host } });
      }
      if (callbackSuccess) {
        callbackSuccess();
      }
    } else {
      yield put(getStoreInfoFailed());
      yield put(getPreferenceFailed());
    }
  } catch (err) {
    yield put(getStoreInfoFailed());
    yield put(getPreferenceFailed());
  }
}

function* verifyPasswordSaga({ payload }: any) {
  const { query, host } = payload || {};
  const { password, role } = query;

  if (!password) {
    return;
  }

  try {
    const res: ResponseGenerator = yield verifyPasswordApi({ host, params: { password } });
    if (res?.meta?.code === 0) {
      yield put(setCurrentPassword(password));
      if (role === ROLE.OWNER) {
        yield put(setStorePublishButton(true));
      }
    } else {
      yield put(setStorePublishButton(false));
      showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E53', {
        fieldName: 'password',
      });
    }
  } catch (err) {
    yield put(setStorePublishButton(false));
  }
}

function* addSubscribeEmailSaga({ payload }: any) {
  try {
    const { value, callback } = payload;
    const res: ResponseGenerator = yield addSubscribeEmailApi({ params: { ...value } });

    if (res?.meta?.code === 0) {
      if (callback) {
        callback();
      }
      showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, 'message.S58');
    }
  } catch (err) {
    showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E1');
  }
}

function* watchPreference(): any {
  yield takeLatest(getStoreInfoStart, getStoreInfoSaga);
  yield takeLatest(verifyPassword, verifyPasswordSaga);
  yield takeLatest(addSubscribeEmailStart, addSubscribeEmailSaga);
}

export default watchPreference;
