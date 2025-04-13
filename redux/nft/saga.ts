import { TYPE_OF_ANT_DESIGN } from '@common//constant';
import showMessage from '@components//Message';
import { put, takeLatest, all, call, select } from 'redux-saga/effects';
import { signSmartContractData } from '@wert-io/widget-sc-signer';
import { ethers } from 'ethers';

import {
  getNFTDetailAPI,
  getListOfferSellOrderAPI,
  makeOfferAPI,
  getListPurchaseHistoryAPI,
  getListMyOfferAPI,
  cancelOfferApi,
  getListMyNFTAPI,
  getHiddenContentApi,
  getResellNftDataApi,
  createResellApi,
  cancelResellTmpApi,
  cancelResellApi,
  getListOwnerNftApi,
  getListSaleHistoryApi,
  getListBidApi,
  verifyWhiteListApi,
  updateAuctionSOApi,
  getRecomendNftApi,
  createBuyNftByBuyerAPI,
  createBuyNowFromResellTmpAPI,
  deleteBuyNowFromResellApiTmp,
  deleteBuyNowFromApi,
  refreshMetadataApi,
} from 'services/NFT';
import {
  getNFTDetailStart,
  getNFTDetailSuccess,
  getNFTDetailFailed,
  getListOfferSellOrderStart,
  getListOfferSellOrderSuccess,
  getListOfferSellOrderFailed,
  makeOfferStart,
  getListPurchaseHistoryStart,
  getListPurchaseHistorySuccess,
  getListPurchaseHistoryFailed,
  getListMyOfferSuccess,
  getListMyOfferFailed,
  getListMyOfferStart,
  cancelOfferStart,
  cancelOfferSuccess,
  cancelOfferFailed,
  getListMyNFTStart,
  getListMyNFTSuccess,
  getListMyNFTFailed,
  getHiddenContentStart,
  getHiddenContentSuccess,
  getHiddenContentFailed,
  getResellNftDataStart,
  getResellNftDataSuccess,
  getResellNftDataFailed,
  createResellStart,
  createResellSuccess,
  createResellFailed,
  cancelResellTmpStart,
  cancelResellStart,
  cancelResellTmpFailed,
  cancelResellTmpSuccess,
  cancelResellSuccess,
  cancelResellFailed,
  getListOwnerNftSuccess,
  getListOwnerNftFailed,
  getListOwnerNftStart,
  getListSaleHistorySuccess,
  getListSaleHistoryStart,
  getListBidSuccess,
  getListBidStart,
  verifyWhiteListStart,
  updateAuctionSOStart,
  getRecomendNftStart,
  getRecomendNftSuccess,
  getBuyTempDataStart,
  getWertConvertSuccess,
  getWertConvertStart,
  getBuyResellTempDataStart,
  refreshMetaDataStart,
} from './slice';
import { getSignedData } from 'utils/fiat';
import { getWertConvertApi } from 'services/fiat';
import { ResponseGenerator } from 'types';
import { selectChainId } from 'redux/preference/selector';

function* getNFTDetailSaga(action: any): any {
  const { host, id, urlCode, callbackSuccess, callbackError } = action.payload;
  try {
    const storeNetworkType: ResponseGenerator = yield select(selectChainId);
    const response = yield getNFTDetailAPI({ id, host, urlCode, storeNetworkType });
    if (response?.meta?.code === 0) {
      const { data } = response;
      yield put(getNFTDetailSuccess({ urlCode: data?.urlCode, data }));
      if (callbackSuccess) {
        callbackSuccess();
      }
    } else {
      if (callbackError) {
        callbackError();
      }
      yield put(getNFTDetailFailed({ urlCode }));
    }
  } catch (e) {
    if (callbackError) {
      callbackError();
    }
    yield put(getNFTDetailFailed(e));
  }
}

function* getListOfferSellOrder(action: any): any {
  const { data, callbackSuccess, callbackError } = action.payload;
  try {
    const response = yield getListOfferSellOrderAPI(data);
    if (response?.meta?.code === 0) {
      const { total } = response?.data || {};

      yield put(
        getListOfferSellOrderSuccess({
          ...response?.data,
          hasMore: action.payload.data.limit < total,
          searchLimit: data.limit,
        }),
      );
      if (callbackSuccess) {
        callbackSuccess();
      }
    } else {
      yield put(getListOfferSellOrderFailed(response));
      if (callbackError) {
        callbackError();
      }
    }
  } catch (e) {
    yield put(getListOfferSellOrderFailed(e));
    if (callbackError) {
      callbackError();
    }
  }
}

function* getListMyOffer(action: any): any {
  try {
    const response = yield getListMyOfferAPI(action.payload);
    if (response?.meta?.code === 0) {
      yield put(getListMyOfferSuccess(response?.data));
    } else {
      yield put(getListMyOfferFailed(response));
    }
  } catch (e) {
    yield put(getListMyOfferFailed(e));
  }
}

function* makeOffer(action: any): any {
  const { callbackSuccess, callbackError } = action.payload;
  try {
    const response = yield makeOfferAPI(action.payload);
    if (response?.meta?.code === 0) {
      callbackSuccess();
    } else {
      callbackError();
    }
  } catch (e) {
    callbackError();
  }
}

function* getListPurchaseHistory(action: any): any {
  try {
    const storeNetworkType: ResponseGenerator = yield select(selectChainId);
    const response = yield getListPurchaseHistoryAPI(action.payload, storeNetworkType);
    if (response?.meta?.code === 0) {
      yield put(getListPurchaseHistorySuccess(response?.data));
    } else {
      yield put(getListPurchaseHistoryFailed(response));
    }
  } catch (e) {
    yield put(getListPurchaseHistoryFailed(e));
  }
}
function* getListSaleHistorySaga(action: any): any {
  try {
    const storeNetworkType: ResponseGenerator = yield select(selectChainId);
    const response = yield getListSaleHistoryApi(action.payload, storeNetworkType);
    if (response?.meta?.code === 0) {
      yield put(getListSaleHistorySuccess(response?.data));
    }
  } catch (e) {}
}

// Todo:
function* cancelOffer(action: any): any {
  try {
    const { txId, currentNetworkId, dataParams, offerId } = action.payload;
    const params = {
      ...dataParams,
      chainId: currentNetworkId,
      txId,
      offerId,
    };
    const response = yield cancelOfferApi(params);
    if (response?.meta?.code === 0) {
      yield put(cancelOfferSuccess({ response: response?.data, offerId }));
    } else {
      yield put(cancelOfferFailed(response));
    }
  } catch (e) {
    yield put(cancelOfferFailed(e));
  }
}

function* getListMyNFT(action: any): any {
  const { limit } = action?.payload || {};

  try {
    const response = yield getListMyNFTAPI({ ...action?.payload });
    if (response?.meta?.code === 0) {
      const { total } = response?.data || {};

      yield put(
        getListMyNFTSuccess({
          ...response?.data,
          searchLimit: limit,
          total,
        }),
      );
    } else {
      yield put(getListMyNFTFailed());
    }
  } catch (e) {
    yield put(getListMyNFTFailed());
  }
}

function* getHiddenContentSaga(action: any): any {
  const { nftifyId, callback } = action.payload;
  try {
    const response = yield getHiddenContentApi({ nftifyId });
    if (response?.meta?.code === 0 && response?.data?.content) {
      const { content } = response.data;
      yield put(getHiddenContentSuccess(content));
      if (callback) {
        callback();
      }
    } else {
      yield put(getHiddenContentFailed());
    }
  } catch (e) {
    yield put(getHiddenContentFailed());
  }
}

function* getResellNftDataSaga(action: any): any {
  const { nftId, callback } = action.payload;
  try {
    const response = yield getResellNftDataApi({ nftId });
    if (response?.meta?.code === 0 && response?.data) {
      yield put(getResellNftDataSuccess(response.data));
      if (callback) {
        callback();
      }
    } else {
      yield put(getResellNftDataFailed({ nftId }));
    }
  } catch (e) {
    yield put(getResellNftDataFailed({ nftId }));
  }
}

function* createResellSaga(action: any): any {
  const {
    signResell,
    resellDataNft,
    values,
    nft,
    callbackSuccess,
    callbackError,
    resellOrderSalt,
    hashResell,
    account,
    notShowMessage,
  } = action.payload;
  try {
    const storeNetworkType: ResponseGenerator = yield select(selectChainId);

    const response = yield createResellApi(
      {
        nftResellId: resellDataNft?._id,
        nftName: nft?.name,
        nftId: nft?._id,
        currencyKey: values?.cryptoUnit,
        quantity: values?.quantity,
        price: values?.price,
        fiatPayment: (values?.fiatPayment || false).toString(),
        metadata: {
          signResell,
          resellOrderSalt,
          hashResell,
          seller: account,
        },
      },
      storeNetworkType,
    );
    if (response?.meta?.code === 0) {
      yield put(createResellSuccess({}));
      if (callbackSuccess) {
        callbackSuccess(response);
      }
      !notShowMessage && showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, 'message.S6');
    } else {
      if (callbackError) {
        callbackError();
      }
    }
  } catch (e) {
    yield put(createResellFailed({}));
    if (callbackError) {
      callbackError();
    }
  }
}

function* cancelResellTmpSaga(action: any): any {
  const { txId, resellOrderId } = action.payload;
  try {
    const storeNetworkType: ResponseGenerator = yield select(selectChainId);
    const response = yield cancelResellTmpApi({
      txId,
      id: resellOrderId,
      storeNetworkType,
    });
    if (response?.meta?.code === 0) {
      yield put(cancelResellTmpSuccess({}));
    }
  } catch (e) {
    yield put(cancelResellTmpFailed({}));
  }
}

function* cancelResellSaga(action: any): any {
  const { txId, resellOrderId, callback } = action.payload;
  try {
    const response = yield cancelResellApi({
      txId,
      id: resellOrderId,
    });
    if (response?.meta?.code === 0) {
      yield put(cancelResellSuccess({}));
      showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, 'message.S8');
      if (callback) {
        callback();
      }
    }
  } catch (e) {
    yield put(cancelResellFailed({}));
  }
}

function* getListOwnerNftSaga(action: any): any {
  const { nftId, limit, offset } = action.payload;
  try {
    const response = yield getListOwnerNftApi({ nftId, limit, offset });
    if (response?.meta?.code === 0 && response?.data) {
      yield put(
        getListOwnerNftSuccess({
          nftId,
          data: response.data,
          hasMore: limit < (response.data.total || 0),
          searchLimit: limit,
        }),
      );
    } else {
      yield put(getListOwnerNftFailed({ nftId }));
    }
  } catch (e) {
    yield put(getListOwnerNftFailed({ nftId }));
  }
}

function* getListBidSaga(action: any): any {
  const { data, callbackSuccess, callbackError } = action.payload;
  try {
    const response = yield getListBidApi(data);
    if (response?.meta?.code === 0) {
      const { total } = response?.data || {};

      yield put(
        getListBidSuccess({
          ...response?.data,
          hasMore: action.payload.data.limit < total,
          searchLimit: data.limit,
        }),
      );
      if (callbackSuccess) {
        callbackSuccess();
      }
    } else {
      if (callbackError) {
        callbackError();
      }
    }
  } catch (e) {
    if (callbackError) {
      callbackError();
    }
  }
}

function* verifyWhiteListSaga(action: any): any {
  const { data, callbackSuccess, callbackError } = action.payload;
  try {
    const response = yield verifyWhiteListApi(data.id);
    if (response?.meta?.code === 0) {
      if (callbackSuccess) {
        callbackSuccess(response?.data);
      }
    } else {
      if (callbackError) {
        callbackError();
      }
    }
  } catch (e) {
    if (callbackError) {
      callbackError();
    }
  }
}

function* updateAuctionSOSaga(action: any): any {
  const { sellOrderId } = action.payload;
  try {
    yield call(updateAuctionSOApi, { sellOrderId });
  } catch (e) {}
}

function* getRecomendNftSaga(action: any): any {
  try {
    const { collectionId, nftId } = action.payload;

    const response = yield getRecomendNftApi({ collectionId, nftifyId: nftId, limit: 20 });
    if (response?.meta?.code === 0) {
      yield put(getRecomendNftSuccess(response.data));
    }
  } catch (e) {}
}

function* getBuyTempDataSaga(action: any): any {
  const { params, callback } = action.payload;
  try {
    const response = yield createBuyNftByBuyerAPI(params);
    if (response?.meta?.code === 0) {
      if (callback) {
        callback(response?.data);
      }
    }
  } catch (e) {}
}

function* getBuyResellTempDataSaga(action: any): any {
  const { params, callback } = action.payload;
  try {
    const storeNetworkType: ResponseGenerator = yield select(selectChainId);

    const response = yield createBuyNowFromResellTmpAPI(params, storeNetworkType);
    if (response?.meta?.code === 0) {
      if (callback) {
        callback(response?.data?.result);
      }
    }
  } catch (e) {}
}

function* getWertConvertSaga(action: any): any {
  const { nftifyExchangeAddress, cost, internalTxId, dataBuyNow } = action.payload || {};
  const { signedData, encodeFunctionData } = getSignedData(action.payload);

  try {
    const response = yield getWertConvertApi({
      payload: {
        from: 'MATIC',
        to: 'usd',
        amount: Number(cost),
        partner_data: {
          sc_id: internalTxId,
          pk_id: process.env.NEXT_PUBLIC_WERT_KEY_ID,
          sc_address: nftifyExchangeAddress,
          sc_input_data: encodeFunctionData,
          signature: signedData.signature,
        },
      },
    });
    if (response?.meta?.code === 0) {
      yield put(getWertConvertSuccess(response?.data?.result));
      if (dataBuyNow) {
        yield deleteBuyNowFromApi(internalTxId);
        return;
      }
      yield deleteBuyNowFromResellApiTmp(internalTxId);
    }
  } catch (e) {}
}

function* refreshMetaDataSaga(action: any): any {
  const { storeId, nftId, callbackSuccess } = action.payload;
  try {
    const response = yield refreshMetadataApi({ storeId, nftId });
    if (response?.meta?.code === 0) {
      showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, 'message.S68');
      if (callbackSuccess) {
        callbackSuccess();
      }
    }
  } catch (e) {}
}

function* watchNFT() {
  yield all([
    takeLatest(getNFTDetailStart, getNFTDetailSaga),
    takeLatest(getRecomendNftStart, getRecomendNftSaga),
    takeLatest(getListMyOfferStart, getListMyOffer),
    takeLatest(getListOfferSellOrderStart, getListOfferSellOrder),
    takeLatest(makeOfferStart, makeOffer),
    takeLatest(getListPurchaseHistoryStart, getListPurchaseHistory),
    takeLatest(cancelOfferStart, cancelOffer),
    takeLatest(getListMyNFTStart, getListMyNFT),
    takeLatest(getHiddenContentStart, getHiddenContentSaga),
    takeLatest(getResellNftDataStart, getResellNftDataSaga),
    takeLatest(createResellStart, createResellSaga),
    takeLatest(cancelResellTmpStart, cancelResellTmpSaga),
    takeLatest(cancelResellStart, cancelResellSaga),
    takeLatest(getListOwnerNftStart, getListOwnerNftSaga),
    takeLatest(getListSaleHistoryStart, getListSaleHistorySaga),
    takeLatest(getListBidStart, getListBidSaga),
    takeLatest(verifyWhiteListStart, verifyWhiteListSaga),
    takeLatest(updateAuctionSOStart, updateAuctionSOSaga),
    takeLatest(getBuyTempDataStart, getBuyTempDataSaga),
    takeLatest(getWertConvertStart, getWertConvertSaga),
    takeLatest(getBuyResellTempDataStart, getBuyResellTempDataSaga),
    takeLatest(refreshMetaDataStart, refreshMetaDataSaga),
  ]);
}

export default watchNFT;
