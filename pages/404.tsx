import { FC, useEffect } from 'react';
import { useRouter } from 'next/router';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';

const Page404: FC<any> = ({}) => {
  const router = useRouter();
  const { locale } = router || {};
  const store = useAppSelector(selectStoreInfo);
  console.log('🚀 ~ store:1111', store);

  useEffect(() => {
    router.replace(
      {
        pathname: handleDynamicUrl(store?.domain, WEB_URL.PAGE404),
      },
      undefined,
      { locale },
    );
  }, [router]);

  return <div></div>;
};

export default Page404;
