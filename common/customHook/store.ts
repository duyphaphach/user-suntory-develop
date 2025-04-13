import { shallowEqual, TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'redux/configStore';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = (state) => useSelector(state, shallowEqual);

export const getHostStore = (req: any) => {
  const suntoryHost = process.env.NEXT_PUBLIC_DOMAIN?.replace('https://', '');
  const hostReq = req?.headers?.host;
  console.log('🚀 ~ returnwrapper.getServerSideProps ~ hostReq:', hostReq);
  const nextRequestMeta = req[Reflect.ownKeys(req).find((s) => String(s) === 'Symbol(NextRequestMeta)') as string];
  let url = nextRequestMeta.__NEXT_INIT_URL;
  if (url?.includes('_next')) {
    url = req?.headers?.referer;
  }

  const storeName = url?.split('/')[3] || '';
  const index = storeName.indexOf('?');
  const baseUrl = index !== -1 ? storeName.substring(0, index) : storeName;

  const host = suntoryHost === hostReq ? `${baseUrl}.${hostReq}` : hostReq;
  //   const host = `${baseUrl}.${suntoryHost}`; //run localhost
  console.log('check log api store-name url', url);
  console.log('storeName', storeName);
  return host;
};
