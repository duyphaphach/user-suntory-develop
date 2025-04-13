import React from 'react';
import Anchor from '../Anchor';
import { Typography } from 'antd';
import { isEmpty } from 'lodash';
import { selectStoreInfo } from 'redux/preference/selector';
import { useAppSelector } from '@common//customHook/store';
import { handleDynamicUrl } from '@common//constant/url';

const { Title } = Typography;

type TypeProps = {
  footerNavValues?: any;
};

const FooterNavigation: React.FC<TypeProps> = ({ footerNavValues }) => {
  const store = useAppSelector(selectStoreInfo);
  return (
    <React.Fragment>
      {!isEmpty(footerNavValues) &&
        footerNavValues?.map((item: any, index: any) => {
          const nav = item?.data?.data || item?.data || [];
          if (!item.heading) return null;
          return (
            <div key={index} className="footer__navigation mb-4">
              <Title level={5}>{item.heading}</Title>
              <div className="navigation-wrapper">
                {!isEmpty(nav) &&
                  nav?.map((option: any, i: any) => (
                    <Anchor key={i} link={handleDynamicUrl(store?.domain, option?.link)} wrappedByLink>
                      {option?.text}
                    </Anchor>
                  ))}
              </div>
            </div>
          );
        })}
    </React.Fragment>
  );
};

export default FooterNavigation;
