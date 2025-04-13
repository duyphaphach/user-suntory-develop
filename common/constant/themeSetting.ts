import { SELL_STATUS } from '.';

export const KEY_THEME_SETTING = {
  BANNER: 'banner',
  HIGHLIGHT: 'highlight',
  VIDEO: 'video',
  CATEGORY: 'category',
  PRODUCT: 'product',
  COLLECTION: 'collection',
  BLOG: 'blog',
  EMAIL: 'email',
  IMAGE_WITH_TEXT: 'image_with_text',
  RICH_TEXT: 'rich-text',
  LOGO: 'logo',
};

export const DEFAULT_TITLE = {
  [KEY_THEME_SETTING.HIGHLIGHT]: 'Highlight',
  [KEY_THEME_SETTING.PRODUCT]: 'Products',
  [KEY_THEME_SETTING.CATEGORY]: 'Category',
  [KEY_THEME_SETTING.COLLECTION]: 'Collection',
  [KEY_THEME_SETTING.BLOG]: 'Blog',
};

export const DEFAULT_LAYOUT = [
  { sectionId: KEY_THEME_SETTING.BANNER, configPosition: 'store-banner', componentType: KEY_THEME_SETTING.BANNER },
  {
    sectionId: KEY_THEME_SETTING.HIGHLIGHT,
    configPosition: 'highlight',
    componentType: KEY_THEME_SETTING.HIGHLIGHT,
    title: DEFAULT_TITLE[KEY_THEME_SETTING.HIGHLIGHT],
  },
  {
    sectionId: 'product_section_1',
    configPosition: 'sort-product_section_1',
    componentType: KEY_THEME_SETTING.PRODUCT,
    title: DEFAULT_TITLE[KEY_THEME_SETTING.PRODUCT],
  },
  {
    sectionId: KEY_THEME_SETTING.CATEGORY,
    configPosition: 'category',
    componentType: KEY_THEME_SETTING.CATEGORY,
    title: DEFAULT_TITLE[KEY_THEME_SETTING.CATEGORY],
  },
];

export const PRODUCT_DISPLAY_TYPE = {
  GRID: 'grid',
  SLIDER: 'slider',
};

export const DEFAULT_ROWS_CONDITION = {
  rows: 2,
  perRows: 4,
};

export const ALIGN_RULE_VAL = {
  left: 'left',
  center: 'center',
};

export const PRODUCT_RULE_VAL = {
  az: 'a-z',
  za: 'z-a',
  highestPrice: 'highestPrice',
  lowestPrice: 'lowestPrice',
  newestSO: 'newestSO',
  oldestSO: 'oldestSO',
  newestCreated: 'newestCreated',
  oldestCreated: 'oldestCreated',
};

export const BLOG_RULE_VAL = {
  lastPublish: 'lastPublish',
  lastModify: 'lastModify',
  lastCreate: 'lastCreate',
  lastHighlight: 'lastHighlight',
};

export const PRODUCT_STATUS = {
  [PRODUCT_RULE_VAL.az]: SELL_STATUS.ALL,
  [PRODUCT_RULE_VAL.za]: SELL_STATUS.ALL,
  [PRODUCT_RULE_VAL.highestPrice]: SELL_STATUS.ALL,
  [PRODUCT_RULE_VAL.lowestPrice]: SELL_STATUS.ALL,
  [PRODUCT_RULE_VAL.newestSO]: SELL_STATUS.ON_SALE,
  [PRODUCT_RULE_VAL.oldestSO]: SELL_STATUS.ON_SALE,
  [PRODUCT_RULE_VAL.newestCreated]: SELL_STATUS.ALL,
  [PRODUCT_RULE_VAL.oldestCreated]: SELL_STATUS.ALL,
};

export const STATUS_DESC = -1;
export const STATUS_ASC = 1;
export const BLOG_PUBLISH_STATUS = {
  PUBLISHED: 1,
  UNPUBLISHED: 0,
};
export const BLOG_HIGHLIGHT_STATUS = {
  HIGHLIGHTED: 1,
  UNHIGHLIGHTED: 0,
};

export const BLOG_STATUS = {
  [BLOG_RULE_VAL.lastPublish]: { status: BLOG_PUBLISH_STATUS.PUBLISHED, sortField: 'updatedAt', sortType: STATUS_DESC },
  [BLOG_RULE_VAL.lastModify]: { sortField: 'updatedAt', sortType: STATUS_DESC },
  [BLOG_RULE_VAL.lastCreate]: { sortField: 'createdAt', sortType: STATUS_DESC },
  [BLOG_RULE_VAL.lastHighlight]: {
    highlight: BLOG_HIGHLIGHT_STATUS.HIGHLIGHTED,
    sortField: 'updatedAt',
    sortType: STATUS_DESC,
  },
};

export const BANNER_DISPLAY_TYPE = {
  FIXED: 'fixed',
  FULL: 'full',
};

export const BANNER_DEFAULT_BUTTON = 'EXPLORE NOW';

export const DEFAULT_BANNER_OPACITY = 40;
export const DEFAULT_RATIO = 'none';

export const RATIO: any = {
  '20:9': 45,
  '16:9': 56.25,
  '3:1': 33,
  '4:1': 25,
};

export const ANIMATION_RULE_VAL = {
  none: '',
  fadeIn: 'fadeIn',
  fadeUp: 'fadeUp',
  fadeDown: 'fadeDown',
};

export const ANIMATION_CLASS: any = {
  [ANIMATION_RULE_VAL.none]: '',
  [ANIMATION_RULE_VAL.fadeIn]: 'fade-in',
  [ANIMATION_RULE_VAL.fadeUp]: 'fade-up',
  [ANIMATION_RULE_VAL.fadeDown]: 'fade-down',
};

export const THEME_TYPE = {
  DEFAULT: 1,
  GAME_THEME: 2,
  DIGITAL_ARTWORK_THEME: 3,
};

export const COLOR_VARIABLE = {
  SECTION_BG_COLOR_LIGHT: '--section-bg-color-light',
  SECTION_BG_COLOR_DARK: '--section-bg-color-dark',
};

export const DEFAULT_BANNER_BG_COLOR = '#525151';
