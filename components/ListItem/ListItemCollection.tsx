import { FC, Fragment } from 'react';
import { Row, Col, Spin } from 'antd';
import Link from 'next/link';

import NoData from 'components/NoData';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import CollectionDefaultItem from './CollectionDefaultItem';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { getPositionScrollCollection, getPreviousPathName } from 'redux/layout/slice';
import CollectionGameItem from '../Game/CollectionGameCard';
import { selectThemeType } from 'redux/config/selector';
import { THEME_TYPE } from '@common//constant/themeSetting';
import LoadingIcon from '../LoadingIcon';
import { selectStoreInfo } from 'redux/preference/selector';

export interface ListItemCollection {
  list: any;
  perRows?: number;
  rows?: number;
  hasMore?: boolean;
  titleNodata?: string;
}

const ListItemCollection: FC<ListItemCollection> = ({ list = [], hasMore, titleNodata }) => {
  const dispatch = useAppDispatch();
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;
  const storeInfo = useAppSelector(selectStoreInfo);
  const onClickLink = () => {
    const html = document.querySelector('html');
    const scrollTop = html?.scrollTop;
    dispatch(getPositionScrollCollection(scrollTop));
    dispatch(getPreviousPathName(''));
  };
  return (
    <Fragment>
      <Row gutter={20} className="w-100 list--collection">
        {list.map((item: any, index: number) => {
          const { urlCode } = item || {};
          return (
            <Col key={index} xs={24} sm={24} md={12} lg={8} xl={6} className="list__item-collection gutter-row">
              <Link href={handleDynamicUrl(storeInfo?.domain, `${WEB_URL.COLLECTION}/${urlCode}`)}>
                {isGameTheme ? (
                  <a onClick={onClickLink}>
                    <CollectionGameItem item={item} />
                  </a>
                ) : (
                  <a className="list__item-collection--wrap" onClick={onClickLink}>
                    <CollectionDefaultItem item={item} />
                  </a>
                )}
              </Link>
            </Col>
          );
        })}
      </Row>
      {list.length === 0 && (
        <div className="list">
          <NoData title={titleNodata} />
        </div>
      )}
      {!hasMore && <Spin size="large" indicator={<LoadingIcon />} />}
    </Fragment>
  );
};

export default ListItemCollection;
