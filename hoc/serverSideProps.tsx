import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { END } from 'redux-saga';
import { wrapper } from 'redux/configStore';
import { getStoreInfoStart } from 'redux/preference/slice';
import nookies from 'nookies';
import { handleRedirectServerSide, handleGetPropsServerSide } from 'utils';
import { PUBLISH_PASSWORD, THEME } from '@common//constant';
import { setPreviewThemeId } from 'redux/config/slice';
import { getHostStore } from '@common//customHook/store';

const withServerSideProps = (getServerSidePropsCallback: any, needCtx?: boolean) => {
  return wrapper.getServerSideProps((store) => async (ctx: any) => {
    const { locale, req, query } = ctx;
    const { role, password, previewThemeId } = query || {};
    const { [PUBLISH_PASSWORD]: publishPassword, [THEME]: cookieTheme } = nookies.get(ctx) || {};

    const host = getHostStore(req);
    console.log('🚀 ~ getServerSideProps ~ host common:', host);
    store.dispatch(
      getStoreInfoStart({
        query: {
          role: role || '',
          password: password || publishPassword,
        },
        host,
      }),
    );

    if (previewThemeId) {
      // for customize with iframe: fetch config by id
      store.dispatch(setPreviewThemeId({ previewThemeId }));
    }
    // end the saga
    store.dispatch(END);
    await store.sagaTask.toPromise();

    const { redirect } = await handleRedirectServerSide(store, ctx);
    const props = await handleGetPropsServerSide(store, cookieTheme);

    return await getServerSidePropsCallback({
      props: {
        ...props,
        ...(await serverSideTranslations(locale, ['common'])),
      },
      redirect,
      ...(needCtx ? { ctx } : {}),
    });
  });
};

export default withServerSideProps;
