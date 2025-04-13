import SSRIcon from 'public/svg/ssr_icon.svg';
import SRIcon from 'public/svg/sr_icon.svg';
import RareIcon from 'public/svg/rare_icon.svg';
import Normalcon from 'public/svg/normal_icon.svg';

export type NFT_RANK_TYPE = 1 | 2 | 3 | 4;

export const NFT_RANK_VALUES = {
  SSR: 1,
  SR: 2,
  RARE: 3,
  NORMAL: 4,
};

export const getNftRankText = {
  [NFT_RANK_VALUES.SSR]: 'SSR',
  [NFT_RANK_VALUES.SR]: 'SR',
  [NFT_RANK_VALUES.RARE]: 'RARE',
  [NFT_RANK_VALUES.NORMAL]: 'NORMAL',
};

export const getNftRankTextLocalize = {
  [NFT_RANK_VALUES.SSR]: 'nft.ssrRank',
  [NFT_RANK_VALUES.SR]: 'nft.srRank',
  [NFT_RANK_VALUES.RARE]: 'nft.rareRank',
  [NFT_RANK_VALUES.NORMAL]: 'nft.normalRank',
};

export const getNftRankIcon = {
  [NFT_RANK_VALUES.SSR]: SSRIcon,
  [NFT_RANK_VALUES.SR]: SRIcon,
  [NFT_RANK_VALUES.RARE]: RareIcon,
  [NFT_RANK_VALUES.NORMAL]: Normalcon,
};

export const PARAMS_GET_BOX = {
  limit: 4,
  offset: 0,
};

export const PURCHASE_TYPE = {
  NFT: 1,
  BOX: 4,
  AIRDROP: 5,
  BURN_REDEEM: 6,
};

export const MAX_REVEAL_BOX_AMOUNT = 50;
export const MAX_BUY_BOX_AMOUNT = 1000;
