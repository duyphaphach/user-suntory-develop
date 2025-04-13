import type { FC } from 'react';
import { Spin } from 'antd';
import cx from 'classnames';

import NoData from 'components/NoData';
import RenderListItem from './RenderListItem';
import LoadingIcon from '../LoadingIcon';
import { BURN_REDEEM_EVENT_KEY, BURN_REDEEM_STATUS } from '@common//constant/burn-redeem';

export enum ListItemType {
  NFT = 0,
  AIRDROP = 1,
  BURN_REDEEM = 2,
}

export const OPEN_IN_TEXT: { [P in ListItemType]?: string } = {
  [ListItemType.BURN_REDEEM]: 'redeem.startsIn',
};

export const TOTAL_CLAIMED_TEXT: { [P in ListItemType]?: string } = {
  [ListItemType.BURN_REDEEM]: 'redeem.totalRedeemed',
};

export const EVENT_STATUS_ENUM: { [P in ListItemType]?: any } = {
  [ListItemType.BURN_REDEEM]: BURN_REDEEM_STATUS,
};

export const EVENT_STATUS_KEY: { [P in ListItemType]?: any } = {
  [ListItemType.BURN_REDEEM]: BURN_REDEEM_EVENT_KEY,
};

export interface ListItem {
  list: any;
  hasMore?: boolean;
  titleNodata?: string;
  price?: any;
  isHistoryPage?: boolean;
  itemType?: ListItemType;
  showFilterMetadata?: boolean;
}

const ListItem: FC<ListItem> = ({
  list = [],
  titleNodata,
  price = 'price',
  isHistoryPage,
  hasMore,
  itemType = ListItemType.NFT,
  showFilterMetadata,
}) => {
  return (
    <>
      <div
        className={cx('list', {
          'list--with-metadata': showFilterMetadata,
        })}
      >
        {list.map((item: any, index: number) => (
          <RenderListItem item={item} isHistoryPage={isHistoryPage} key={index} price={price} itemType={itemType} />
        ))}
        {list.length === 0 && <NoData title={titleNodata} />}
      </div>
      {!hasMore && <Spin size="large" indicator={<LoadingIcon />} />}
    </>
  );
};

export default ListItem;
