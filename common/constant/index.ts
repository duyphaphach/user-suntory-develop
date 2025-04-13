import { TFunction } from 'next-i18next';
import N1CoinLogo from 'public/svg/n1_bep_20.svg';
import USDTCoinLogo from 'public/svg/usdt_bep_20.svg';
import BUSDTCoinLogo from 'public/svg/busd_bep_20.svg';
import USDCoinLogo from 'public/svg/usd_coin.svg';
import BSCLogo from 'public/svg/binance_logo.svg';
import EthereumLogo from 'public/svg/ethereum_logo.svg';
import PolygonLogo from 'public/svg/polygon_logo.svg';
import CardanoLogo from 'public/svg/cardano_logo.svg';
import MeldLogo from 'public/svg/meld_logo.png';
import AvalancheLogo from 'public/svg/avalanche_logo.svg';
import AvalanchePowered from 'public/images/powered_by_avalanche.png';

export const HTTP_RESPONSE = {
  SUCCESS: 200,
  SUCCESS_201: 201,
  ERROR_CODE_401: 401,
  ERROR_CODE_400: 400,
  ERROR_CODE_404: 404,
  ERROR_CODE_500: 500,
};

export const ERROR_METAMASK = {
  CANCEL_METAMASK: 4001,
  REJECTED: 'ACTION_REJECTED',
};

export const BUY_STEP = {
  BUY_NOW: 'BUY_NOW',
  APPROVE: 'APPROVE',
  APPROVE_FIRSTIME: 'APPROVE_FIRSTIME',
  APPROVE_CURRENCY: 'APPROVE_CURRENCY',
  COMPLETE: 'COMPLETE',
  FINISH: 'FINISH',
  ERROR: 'ERROR',
  BUY_NOW_ERROR: 'BUY_NOW_ERROR',
  TRANSACTION_ERROR: 'TRANSACTION_ERROR',
  BUY_RESELL_PROCESSING: 'BUY_RESELL_PROCESSING',
  BUY_RESELL_SUCCESS: 'BUY_RESELL_SUCCESS',
  BUY_RESELL_FAIL: 'BUY_RESELL_FAIL',
  BUYNOW_FORM_STORE: 'BUYNOW_FORM_STORE',
  BUYNOW_FORM_RESELL: 'BUYNOW_FORM_RESELL',
  FIAT_PAYMENT: 'FIAT_PAYMENT',
};

export const BUY_STATUS = {
  PENDING: 0,
  COMPLETED: 1,
};

export enum TRANSFER_NFT_STATUS {
  PROCESSING = 1,
  SUBMITED = 2,
  FAILED = 3,
  COMPLETED = 4,
  NO_SUFFICIENT = 5,
}

export const MAKE_OFFER_STEP = {
  MAKE_OFFER: 'MAKE_OFFER',
  APPROVE: 'APPROVE',
};

export const LANGUAGE_DEFAULT = 'en';

export const WIDTH_DRAWER = {
  WIDTH_340: 340,
  WIDTH_460: 460,
};

export const BREAKPOINT_LG = 1024;
export const BREAKPOINT_SM = 768;
export const BREAKPOINT_MOBILE = 575;

export const EMAIL_REGEX =
  /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;
export const PHONE_REGEX =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
export const SUB_DOMAIN_NAME_REGEX = /^[a-zA-Z0-9\s]+$/i;
export const REGEX_WORD_REGEX = /^[aA-zZ]+$/;
export const USERNAME_REGEX = /^[a-zA-Z0-9\s-_]+$/g;
export const WHITE_SPACE_REGEX = /^\s/;
export const START_WITH_ZERO_REGEX = /^0/;

export const LIGHT_MODE = 'light';
export const DARK_MODE = 'dark';
export const THEME = 'NFTIFYTheme';

export const TIME_RESEND_CODE = 60;

export const OTP_LENGTH = 6;
export const MAX_LENGTH_TOTAL_COPIES = 12;
export const MAX_LENGTH_SEARCH_INPUT = 256;
export const MAX_LENGTH_EMAIL_INPUT = 256;
export const MAX_LENGTH_254 = 254;
export const MAX_LENGTH_1000 = 1000;
export const MAX_LENGTH_PHONE_NUMBER = 32;
export const MAX_LENGTH_INPUT = 256;
export const MAX_LENGTH_STORE_NAME = 60;
export const MIN_LENGTH_STORE_NAME = 4;
export const MIN_LENGTH_NAME = 2;
export const MAX_LENGTH_30 = 30;
export const MAX_LENGTH_USERNAME_NAME = 60;
export const IMAGE_MAX_SIZE = 3 * 1024 * 1024;
export const IMAGE_MAX_SIZE_MB = 3;
export const IMAGE_DEFAULT_FORMAT = ['image/png', 'image/jpeg'];
export const ACCEPT_IMAGE = '.png, .jpg, .jpeg';
export const MAX_LENGTH_32 = 32;

export const PAGE_SIZE_OPTIONS = ['10', '20', '50'];
export const FORMAT_DATE = 'dd-MM-yyyy HH:mm:ss';
export const FORMAT_TIME = 'HH:mm:ss';
export const FORMAT_DAY = 'dd-MM-yyyy';
export const DATE_FORMAT_ATTRIBUTES = 'MMM Do, YYYY';
export const PAGE_SIZE = 10;
export const BLOG_DATE_FORMAT = 'MMM dd, yyyy';
export const END_LOCK_TIME_FORMAT = 'DD MMM YY HH:mm';

export const MAX_LENGTH_PRICE = 18;
export const DECIMAL_SCALE_PRICE = 18;

export const SELL_ORDER_STATUS = {
  COMMING_SOON: 1,
  ON_SALE: 2,
  SOLD_OUT: 3,
  CANCEL_PROCESSING: 4,
};

export const SELL_ORDER_STATUS_STRING = {
  COMMING_SOON: '1',
  ON_SALE: '2',
  SOLD_OUT: '3',
  CANCEL_PROCESSING: '4',
  ON_SALE_AND_PROCESSING: '2',
  NFT_STATUS: '0',
};

export const NFT_STATUS = {
  OFF_SALE: 1,
  ON_SALE: 2,
  SOLD_OUT: 3,
  PROCESSING: 4,
};

export const LIST_ITEM = {
  MY_ACCOUNT: 'myAccount',
  MY_OFFER: 'myOffer',
  PURCHASE_HISTORY: 'purchaseHistory',
  MY_NFT: 'myNFT',
};

export const STEP_ONBOARDING = {
  STEP1: 1,
  STEP2: 2,
  STEP3: 3,
  STEP4: 4,
};

export type offerType = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export const getOfferType = (t: TFunction) => ({
  [1]: t('common.text_open'),
  [2]: t('common.text_expired'),
  [3]: t('common.text_cancelled'),
  [4]: t('common.text_accepted'),
  [5]: t('common.text_processing'),
  [6]: t('common.text_processing'),
  [0]: t('common.text_processing'),
});

export const FINISH_STATUS = {
  PROCESSING: 'PROCESSING',
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR',
};

export const OFFER_STATUS = {
  ALL: 0,
  OPEN: 1,
  EXPIRED: 2,
  CANCELLED: 3,
  ACCEPTED: 4,
  PROCESSING: 5,
};

export const KEY_RENDER_COMPONENT = {
  BUTTON: 'Button',
  LOGO: 'Logo',
  SEARCH_BAR: 'SearchBar',
  LIST: 'List',
  NAVIGATION: 'Navigation',
  MOBILE: 'Mobile',
  LINK_SECTION: 'Link:Section',
  LINK: 'Link',
  LINK_MEDIA: 'Link:Media',
  HIGHLIGHT_IMAGE: 'Highlight:Image',
  HIGHLIGHT_INFO: 'Highlight:Info',
  HIGHLIGHT_MORE: 'Highlight:More',
};

export const TYPE_OF_ANT_DESIGN = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  IMG_DONE: 'done',
};

export const WALLET_TYPES = {
  METAMASK: 'metamask',
  WALLET_CONNECT: 'wallet connect',
  WALLET_LINK: 'wallet link',
  DAPP: 'dapp',
};
export const BSCMainnetChainId = '0x38';
export const BSCMainnetChainIdDec = 56;
export const BSCTestnetChainId = '0x61';
export const BSCTestnetChainIdDec = 97;
export const EtherMainnetChainIdDec = 1;

export const EtherTestnetChainId = '0x5';
export const EtherTestnetChainIdDec = 11155111;

export const PolygonMainnetChainIdDec = 137;
export const PolygonTestnetChainId = '0x13882';
export const PolygonTestnetChainIdDec = 80002;
export const MeldTestnetChainIdDec = 222000222;
export const MeldMainnetChainIdDec = 333000333;
export const CardanoMainnetChainIdDec = -1;
export const CardanoTestnetChainIdDec = -2;
export const CardanoMainnetChainIdDecReal = 1;
export const CardanoTestnetChainIdDecReal = 0;
export const AvalancheChainId = 43114;
export const AvalancheTestnetChainId = 43113;

export const ChainIdSupportWeb2 = [EtherTestnetChainIdDec, EtherMainnetChainIdDec];

export const LIST_CARDANO_CHAIN = [CardanoMainnetChainIdDec, CardanoTestnetChainIdDec];

export const CHAIN_INFO = {
  BSC: {
    name: 'Binance Smart Chain',
    value: BSCMainnetChainIdDec,
    valueString: BSCMainnetChainIdDec.toString(),
    icon: BSCLogo,
    textWarning: 'Binance Smart Chain - Mainnet',
    url: 'https://bscscan.com',
    suffixToken: 'BEP-20',
    explorerName: 'BSCscan',
    suffixKey: '',
  },
  BSC_TESTNET: {
    name: 'Binance Smart Chain Testnet',
    value: BSCTestnetChainIdDec,
    valueString: BSCTestnetChainIdDec.toString(),
    icon: BSCLogo,
    textWarning: 'Binance Smart Chain - Testnet',
    url: 'https://testnet.bscscan.com',
    suffixToken: 'BEP-20',
    explorerName: 'BSCscan',
    suffixKey: '',
  },
  ETHER: {
    name: 'Ethereum',
    value: EtherMainnetChainIdDec,
    valueString: EtherMainnetChainIdDec.toString(),
    icon: EthereumLogo,
    textWarning: 'Ethereum - Mainnet',
    url: 'https://etherscan.io',
    suffixToken: 'ERC-20',
    explorerName: 'Etherscan',
    suffixKey: '_ETH',
  },
  ETHER_TESTNET: {
    name: 'Sepolia',
    value: EtherTestnetChainIdDec,
    valueString: EtherTestnetChainIdDec.toString(),
    icon: EthereumLogo,
    textWarning: 'Ethereum (Sepolia) - Testnet',
    url: 'https://sepolia.etherscan.io',
    suffixToken: 'ERC-20',
    explorerName: 'Etherscan',
    suffixKey: '_ETH',
  },
  POLYGON: {
    name: 'Polygon',
    value: PolygonMainnetChainIdDec,
    valueString: PolygonMainnetChainIdDec.toString(),
    icon: PolygonLogo,
    textWarning: 'Polygon - Mainnet',
    url: 'https://polygonscan.com',
    suffixToken: 'ERC-20',
    explorerName: 'Polygonscan',
    suffixKey: '_POL',
  },
  POLYGON_TESTNET: {
    name: 'Polygon Amoy Testnet',
    value: PolygonTestnetChainIdDec,
    valueString: PolygonTestnetChainIdDec.toString(),
    icon: PolygonLogo,
    textWarning: 'Polygon Amoy - Testnet',
    url: 'https://www.oklink.com/amoy',
    suffixToken: 'ERC-20',
    explorerName: 'Polygonscan',
    suffixKey: '_POL',
  },
  CARDANO: {
    name: 'Cardano',
    value: CardanoMainnetChainIdDec,
    valueString: CardanoMainnetChainIdDec.toString(),
    icon: CardanoLogo,
    textWarning: 'Cardano - Mainnet',
    url: 'https://cexplorer.io',
    suffixToken: '',
    explorerName: 'Cardanoscan',
    suffixKey: '',
  },
  CARDANO_TESTNET: {
    name: 'Cardano Preprod',
    value: CardanoTestnetChainIdDec,
    valueString: CardanoTestnetChainIdDec.toString(),
    icon: CardanoLogo,
    textWarning: 'Cardano - Preprod',
    url: 'https://preprod.cexplorer.io',
    suffixToken: '',
    explorerName: 'Cardanoscan',
    suffixKey: '',
  },
  MELD_TESTNET: {
    name: 'Meld',
    value: MeldTestnetChainIdDec,
    valueString: MeldTestnetChainIdDec.toString(),
    icon: MeldLogo,
    textWarning: 'Meld - Testnet',
    url: 'https://subnets-test.avax.network/meld',
    suffixToken: '',
    explorerName: 'Meldscan',
    suffixKey: '_MELD',
  },
  MELD: {
    name: 'Meld',
    value: MeldMainnetChainIdDec,
    valueString: MeldMainnetChainIdDec.toString(),
    icon: MeldLogo,
    textWarning: 'Meld - Mainnet',
    url: 'https://avascan.info/blockchain/meld',
    suffixToken: '',
    explorerName: 'Meldscan',
    suffixKey: '_MELD',
  },
  AVALANCHE: {
    name: 'Avalanche C-Chain',
    shortName: 'Avalanche',
    value: AvalancheChainId,
    valueString: AvalancheChainId.toString(),
    icon: AvalancheLogo,
    sidebarIcon: AvalanchePowered,
    textWarning: 'Avalanche C-Chain',
    url: 'https://snowtrace.io',
    suffixToken: 'AVAX',
    explorerName: 'Avascan',
    suffixKey: '_AVAX_C_CHAIN',
  },
  AVALANCHE_TESTNET: {
    name: 'Avalanche Fuji Testnet',
    shortName: 'Avalanche',
    value: AvalancheTestnetChainId,
    valueString: AvalancheTestnetChainId.toString(),
    icon: AvalancheLogo,
    sidebarIcon: AvalanchePowered,
    textWarning: 'Avalanche Fuji Testnet',
    url: 'https://testnet.snowtrace.io',
    suffixToken: 'AVAX',
    explorerName: 'Avascan',
    suffixKey: '_AVAX_C_CHAIN',
  },
  SEPOLIA_ETH: {
    name: '  SepoliaETH - ETH Testnet',
    shortName: 'Avalanche',
    value: EtherTestnetChainIdDec,
    valueString: EtherTestnetChainIdDec.toString(),
    icon: EthereumLogo,
    textWarning: 'Sepolia ETH Testnet',
    url: 'https://sepolia.etherscan.io/',
    suffixToken: 'ERC-20',
    explorerName: 'Etherscan',
    suffixKey: '_ETH',
  },
};

export const DEBOUNCE_SEARCH_TIME = 600;

export const OFFER_MODE = ['0', '1']; //0: flase , 1 true

export const ADDRESS_KEY = ['N1ADDRESS', 'NFTIFYADDRESS', 'NFTIFY_EXCHANGE_ADDRESS'];

export const CANCEL_OFFER_STATUS = {
  USER_REJECT: 'USER_REJECT',
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR',
  PROGRESS: 'PROGRESS',
};

export const SORT_TYPE = [
  {
    key: 'ascend',
    value: 1,
  },
  {
    key: 'descend',
    value: -1,
  },
];

export const TYPE_CHECK_CURRECY = {
  BUY_NOW: 'BUY_NOW',
  MAKE_OFFER: 'MAKE_OFFER',
  BID: 'BID',
};

export const INIT_UNIT_256 = '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff';

export const sellOrderCancelled = (status: number) => {
  return status === 2;
};

export const DEFAULT_USER_NAME = 'Unnamed';

export const SOCKET_EVENT = {
  TRANFER_WEB2_ERROR: 'no-sufficient',
  ACCEPT_OFFER: 'acceptedOffer',
  CANCEL_OFFER: 'canceledOffer',
  BUY_NFT: 'buyNFT',
  CANCEL_SELL_ORDER: 'canceledSaleOrder',
  CANCEL_SELL_ORDER_PROCESSING: 'canceledSaleOrder_processing',
  ACCEPT_OFFER_PROCESSING: 'acceptedOffer_processing',
  CANCEL_OFFER_PROCESSING: 'canceledOffer_processing',
  MAINTAIN_MODE_CHANGE: 'maintainMode',
  ACTIVE_FEATURE: 'activeFeature',
  DEACTIVE_FEATURE: 'deactiveFeature',
  DEACTIVE_FEATURE_PROCESSING: 'deactiveFeatureProcessing',
  CANCEL_RESELL_ORDER_PROCESSING: 'cancel-resell-order-processing',
  CANCEL_RESELL_ORDER_SUCCESS: 'cancelled-resell-order',
  BUY_RESELL: 'buy-nft-resell',
  TRANSFER_NFT: 'transferNft',
  MAKE_OFFER: 'makeOffer',
  OPEN_BOX: 'open-box',
  CLAIM_AO: 'claim-airdrop',
  LISTING_NFT_CARDANO_SUCCESS: 'putOnSaleCardanoSuccess',
  BURN_REDEEM: 'burn-redeem',
};

export const DECIMAL_SCALE_NUMBER = 2;

export const COIN = {
  nftify: {
    name: 'N1',
    key: 'nftify',
    value: 'nftify',
    icon: N1CoinLogo,
  },
  tether: {
    name: 'USDT',
    key: 'tether',
    value: 'tether',
    icon: USDTCoinLogo,
  },
  busd: {
    name: 'BUSD',
    key: 'busd',
    value: 'busd',
    icon: BUSDTCoinLogo,
  },
  'usd-coin': {
    name: 'USDC',
    key: 'usd-coin',
    value: 'usd-coin',
    icon: USDCoinLogo,
  },
};

export const NFT_SCROLL_CONFIG = {
  y: 400,
  x: false,
  scrollToFirstRowOnChange: true,
};

export const INITIAL_TABLE_PARAMS = {
  currentPage: 1,
  pageSize: PAGE_SIZE,
};

export const LIMIT_ITEM_MY_NFT = 12;

export const NOT_FOUND = 'NOT_FOUND';

export const PUBLISH_STATUS = {
  PUBLISH: true,
  UNPUBLISH: false,
};
export const ROLE = {
  OWNER: 'owner',
};

export const USER_ROLE = {
  WEB3: 6,
  WEB2: 2,
};
export const PUBLISH_PASSWORD = 'publish_password';
export const CHAIN_TYPE_ERC = {
  ERC_1155: {
    NAME: 'ERC-1155',
    VALUE: 1,
  },
  ERC_721: {
    NAME: 'ERC-721',
    VALUE: 2,
  },
};

export const CONTRACT_TOKEN_TYPE = {
  ERC_1155: 0,
  ERC_721: 1,
};

export const NFT_FORMAT = {
  IMAGE: 'image',
  AUDIO: 'audio',
  VIDEO: 'video',
  MODEL: '3d',
};

export enum STORE_STATUS {
  ACTIVE = 'active',
  PENDING = 'pending',
  INACTIVE = 'inactive', // user close store // TODO: not use inactive status, use pending status for close store
  EXPIRED = 'expired', // store expire 15 days without renew
}

export const CURRENT_WALLET = {
  WALLET_CONNECT: 'walletConnect',
  METAMASK: 'metamask',
  WEB2: 'web2',
  COIN_BASE_CONNECT: 'COIN_BASE_CONNECT',
  NAMI_CONNECT: 'NAMI_CONNECT',
};

export const COINBASE_KEY = {
  SESSION_LINK: '-walletlink:https://www.walletlink.org:session:linked',
  SESSION_ID: '-walletlink:https://www.walletlink.org:session:id',
  SESSION_SECRET: '-walletlink:https://www.walletlink.org:session:secret',
  WALLET_LINK_VERSION: '-walletlink:https://www.walletlink.org:version',
  WALLET_USERNAME: '-walletlink:https://www.walletlink.org:walletUsername',
  APP_VERSION: '-walletlink:https://www.walletlink.org:AppVersion',
  HAS_CHAIN_OVERIDDEN: '-walletlink:https://www.walletlink.org:HasChainOverriddenFromRelay',
  DEFAULT_RPC: '-walletlink:https://www.walletlink.org:DefaultJsonRpcUrl',
  DEFAULT_CHAIN_ID: '-walletlink:https://www.walletlink.org:DefaultChainId',
  ADDRESS: '-walletlink:https://www.walletlink.org:Addresses',
};

export const LIST_NETWORK_RPC_MAINNET: any = {
  56: 'https://bsc-dataseed.binance.org/',
  137: 'https://rpc-mainnet.maticvigil.com/',
  1: 'https://mainnet.infura.io/v3/a5bf235847a245d98822410f2f42f3d0',
  333000333: 'https://subnets.avax.network/meld/mainnet/rpc',
};

export const METAMASK_DEEPLINK = 'https://metamask.io/download';
export const NAMI_WALLET_DEEPLINK = 'https://namiwallet.io';

export const BRIDGE_URL = 'https://pancakeswap.bridge.walletconnect.org';

//NETWORK MAINNET
export const NETWORK_URL = 'https://mainnet.infura.io/v3/a5bf235847a245d98822410f2f42f3d0';
export const NETWORK_URL_BSC = 'https://bsc-dataseed.binance.org/';

// collection
export const COLLECTION_ITEM_TYPE = {
  ERC721: '1',
  ERC1155: '2',
};
export const getCollectionItemType = (t: TFunction) => ({
  [COLLECTION_ITEM_TYPE.ERC721]: t('common.erc721'),
  [COLLECTION_ITEM_TYPE.ERC1155]: t('common.erc1155'),
});

export const CURRENCY_KEY = {
  ETHEREUM: 'ethereum',
  USD_COIN: 'usd-coin',
  TETHER_COIN: 'tether',
};

export const LOADMORE_LIMIT = 20;
export const META_DATA_TYPE = {
  PROPS: {
    index: 0,
    value: 'props',
    type: '',
    currentName: 'currentProps',
  },
  LEVELS: {
    index: 1,
    value: 'levels',
    type: '',
    currentName: 'currentLevels',
  },
  STATS: {
    index: 2,
    value: 'stats',
    type: 'number',
    currentName: 'currentStats',
  },
  BOOSTS: {
    index: 3,
    value: 'boosts',
    type: 'boost_percentage',
    currentName: 'currentBoosts',
  },
  DATE: {
    index: 4,
    value: 'date',
    type: 'date',
    currentName: 'currentDate',
  },
};

export const SOCIAL_LINK = {
  YOUTUBE: 'youtube',
  INSTAGRAM: 'instagram',
  FACEBOOK: 'facebook',
  TWITTER: 'twitter',
  MEDIUM: 'medium',
  WEBSITE: 'website',
};

export const PATH_WITH_LOADMORE = ['/discover', '/history', '/search', '/collection'];
export const DATE_FORMAT_LIST = ['DD/MM/YYYY', 'DD/MM/YY'];

export const NFT_RESELL_STATUS = {
  NOT_FOR_SALE: 1,
  ONSALE: 2,
  PROCESSING: 3,
};

export const STEP_CANCEL_RESELL = {
  PROCESSING: 'PROCESSING',
  FAIL: 'FAIL',
  SUCCESS: 'SUCCESS',
};

export const RESELL_ORDER_STATUS = {
  ACTIVE: 1,
  CANCELLED: 2,
  CLOSED: 3,
  CANCEL_PROCESSING: 4,
  INVALID: 5,
};

export const CONTRACT_PROCESS_STATUS = {
  PROCESSING: 0,
  SUCCESS: 1,
};

export const STAKING_STATUS = {
  ACTIVE_PROCESSING: 0,
  ACTIVE: 1,
  DEACTIVE_PROCESSING: 2,
  DEACTIVE: 3,
};

export const FEATURE_RESELL = {
  NAME: 'Secondary Sale',
};

export const initialParamsTable = {
  currentPage: 1,
  limit: PAGE_SIZE,
  sortField: '',
  sortType: '',
  sortOrder: '',
};

export const ACTIVITY_TYPE = {
  ALL: 0,
  SALE: 1,
  OFFER: 2,
  BID: 3,
  BOX: 4,
  AIRDROP: 5,
  BURN_REDEEM: 6,
};

export const MY_NFT_FILTER_STATUS = {
  ALL: 0,
  ON_SALE: 2,
};

export const PARAMS_SEARCH_MY_NFT = {
  name: '',
  status: 0,
};

export const SELL_STATUS = {
  ALL: 0,
  NOT_FOR_SALE: 1,
  ON_SALE: 2,
  SOLD_OUT: 3,
};

export const OPTIONS_SALE_METHODS = {
  ALL: 0,
  PRIMARY_SALE: 1,
  SECONDARY_SALE: 2,
};

export const htmlEntities = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&apos;': "'",
  '&nbsp;': ' ',
};

// token status
export const TOKEN_STATUS = {
  IN_REVIEW: 1,
  ACTIVE: 2,
  INACTIVE: 3,
  NOT_EXISTS: -1,
};

export const HIGHLIGHT_BLOG_STATUS = {
  SHOW: '1',
  HIDE: '2',
};

export const TEXT_FOR_TOKEN_HAS_NO_PRICE = '~$--';

export const CANCEL_CONTRACT_TYPE = {
  CANCEL_OFFER: 1,
  CANCEL_SELL_ORDER: 2,
  CANCEL_SELL_ORDER_RESELL: 3,
};

export const STEP_TRANSFER_NFT = {
  TRANSFERRING: 1,
  PROCESSING: 2,
};

export const CREATOR_TYPE = {
  STORE_OWNER: 1,
  ARTIST: 4,
};

export const CODE_QUANTITY_TYPE = {
  UNLIMITED: 0,
  LIMITED: 1,
};

export const USAGE_LIMIT = {
  UNLIMITED: 0,
  ONE_PER_CUSTOMER: 1,
};

export const PARAMS_GET_ALL = {
  limit: -1,
  offset: 0,
};

export const ERROR_CONTROLLER_INVALID = ': Only controllers';
export const BID_STEP = {
  BID: 'BID',
  SIGN: 'SIGN',
  APPROVE: 'APPROVE',
};

//Sell Order type
export const SELL_ORDER_STORE_STATUS = {
  ACTIVE: 1,
  CANCELLED: 2,
  CLOSED: 3,
  CANCEL_PROCESSING: 4,
  BLOCKED: 6,
};

export const DEFAULT_LIMIT = 10;

export const OPTIONS_SELLING_METHOD = {
  ALL: 0,
  TIMED_AUCTION: 1,
  INSTANT_SALE: 2,
};

export const BUY_METHOD = {
  BUY_NOW: 'BUY_NOW',
  MAKE_OFFER: 'MAKE_OFFER',
  BID: 'BID',
};

export const DEFAULT_LANGUAGE = 'en';

export const SKIP_PHYSICAL_ITEM = {
  ALLOW: 1,
  NOT_ALLOW: 2,
};

export const SELLING_METHOD_TYPE = {
  BUY_NOW: 1,
  MAKE_OFFER: 2,
  TIMED_AUCTION: 3,
  MYSTERY_BOX: 4,
  AIRDROP: 5,
};

export const DISPLAY_LAYOUT = {
  MIX: 'mix',
  STEP: 'step',
};

export const LANGUAGE = {
  EN: 'en',
  JP: 'jp',
  CN: 'cn',
  ES: 'es',
  FR: 'fr',
};

export const BETA_FEATURE = {
  BICONOMY: 'bcActive',
  BICONOMY_KEY: 'bcData',
  MANAGE_COLLECTION: 'collectionArtistPermission',
  TRANSFER_STORE: 'transferStorePermission',
  ORIGIN_NFT_LINK_PERMISSION: 'originNftLinkPermission',
  FILTER_METADATA: 'filterMetadataPermission',
  REBRANDABLE: 'rebrandable',
};

export const SELL_METHOD = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
};

export const IS_DEV_MODE = process.env.NEXT_PUBLIC_IS_DEV;

export const VERIFY_CODE_TYPE = {
  LOGIN: 1,
  TRANSFER: 2,
};
