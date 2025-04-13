import { validateStatus } from '../utils/validateStatus';
import { HTTP_RESPONSE, TYPE_OF_ANT_DESIGN } from '../common/constant';
import axios from 'axios';
import { logout } from 'redux/home/slice';
import showMessage from '@components//Message';
import { storeGlobal } from 'redux/configStore';
import { getCloseStoreStatusSuccess } from 'redux/preference/slice';
import Router from 'next/router';

const HEADERS: any = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept',
};

const HEADERS_MULTIPLE_PART = {
  ...HEADERS,
  'Content-Type': 'multipart/form-data; boundary=something',
  Accept: 'application/json',
};

export const getToken = (token: any): any => {
  HEADERS['Authorization'] = `Bearer ${token}`;
  HEADERS_MULTIPLE_PART['Authorization'] = `Bearer ${token}`;
};

const getFullUrl = (url: string) => {
  if (url.startsWith('http')) {
    return url;
  }
  if (!url.startsWith('/')) {
    url = '/' + url;
  }
  const isServer = typeof window === 'undefined';
  if (isServer) {
    return `${process.env.NEXT_PUBLIC_API_INTERNAL_URL}` + url;
  }
  return `${process.env.NEXT_PUBLIC_API_URL}` + url;
};

const throttledResetToLogin = () => {
  console.log('888888');

  storeGlobal?.dispatch(logout());
};

const checkErrorNetwork = (err?: any) => {
  if ((err?.toJSON() && err?.toJSON().msg === 'Network Error') || err?.message === 'Network Error') {
    return showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E35');
  }
  return err;
};

const checkErrorStatus = (response?: any, outsideUrl?: boolean) => {
  if (response?.statusCode === HTTP_RESPONSE.ERROR_CODE_404) {
    storeGlobal?.dispatch(getCloseStoreStatusSuccess(true));
    return response;
  }

  if (response?.meta?.code === 0 || response?.data?.isVerified === false || outsideUrl) {
    return response;
  }
  if (response?.meta?.errorCode) {
    if (response?.meta?.errorCode !== 'E-1') {
      showMessage(TYPE_OF_ANT_DESIGN.ERROR, `message.${response?.meta?.errorCode}`, response?.meta?.extraInfo);
    } else {
      showMessage(TYPE_OF_ANT_DESIGN.ERROR, response?.meta?.msg);
    }
  }
  return response;
};

const handleErrorInThen = (err?: any) => {
  return (err?.response?.data && checkErrorStatus(err.response.data)) || checkErrorNetwork(err);
};

const handleCatchErr = (err?: any) => {
  return (err?.response?.data && err.response.data) || checkErrorNetwork(err);
};

const api = {
  post: (endpoint: string, params?: any) => {
    console.log('getFullUrl(endpoint)', getFullUrl(endpoint));
    return axios
      .post(getFullUrl(endpoint), params, {
        headers: HEADERS,
        validateStatus: (status: any) => validateStatus(status),
      })
      .then((response: any) => {
        if (response?.status === HTTP_RESPONSE.ERROR_CODE_401) {
          throttledResetToLogin();
          return response?.data;
        }
        return checkErrorStatus(response?.data);
      }, handleErrorInThen)
      .catch(handleCatchErr);
  },

  postMultiplePart: (endpoint: string, params: any) => {
    return axios
      .post(getFullUrl(endpoint), params, {
        headers: HEADERS_MULTIPLE_PART,
        validateStatus: (status: any) => validateStatus(status),
      })
      .then((response: any) => {
        if (response?.status === HTTP_RESPONSE.ERROR_CODE_401) {
          throttledResetToLogin();
          return response?.data;
        }
        return checkErrorStatus(response?.data);
      }, handleErrorInThen)
      .catch(handleCatchErr);
  },

  get: (endpoint: string, params = {}, outsideUrl?: boolean) => {
    console.log('getFullUrl(endpoint)', getFullUrl(endpoint));
    return axios
      .get(getFullUrl(endpoint), {
        params: params,
        headers: HEADERS,
        validateStatus: (status: any) => validateStatus(status),
      })
      .then((response: any) => {
        if (response?.status === HTTP_RESPONSE.ERROR_CODE_401) {
          throttledResetToLogin();
          return response?.data;
        }
        return checkErrorStatus(response?.data, outsideUrl);
      }, handleErrorInThen)
      .catch(handleCatchErr);
  },

  put: (endpoint: string, params: any) => {
    return axios
      .put(getFullUrl(endpoint), params, {
        headers: HEADERS,
        validateStatus: (status: any) => validateStatus(status),
      })
      .then((response: any) => {
        if (response?.status === HTTP_RESPONSE.ERROR_CODE_401) {
          throttledResetToLogin();
          return response?.data;
        }
        return checkErrorStatus(response.data);
      }, handleErrorInThen)
      .catch(handleCatchErr);
  },

  delete: (endpoint: string, params: any) => {
    return axios
      .delete(getFullUrl(endpoint), {
        params: params,
        headers: HEADERS,
        validateStatus: (status: any) => validateStatus(status),
      })
      .then((response: any) => {
        if (response?.status === HTTP_RESPONSE.ERROR_CODE_401) {
          throttledResetToLogin();
          return response?.data;
        }
        return checkErrorStatus(response?.data);
      }, handleErrorInThen)
      .catch(handleCatchErr);
  },
};

export { api };
