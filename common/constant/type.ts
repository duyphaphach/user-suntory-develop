import { ListItemType } from '@components//ListItem';

export interface NftCardType {
  type?: 'box' | 'nft' | 'view-only' | 'claimed-nft';
}

export type NftCardProps = {
  item: any;
  isHistoryPage?: boolean;
  price?: any;
  sizes?: any;
  isOnAuction?: any;
  updateEventStatus?: any;
  bidEventStatus?: any;
  isMyNft?: boolean;
  itemType?: ListItemType;
  customRenderCardInfo?: any;
} & NftCardType;
