import { WEB_URL } from '@common//constant/url';
import { i18n } from 'next-i18next';

export const NAVIGATION_KEY = {
  HOME: 'home',
  DISCOVER: 'discover',
  MYSTERY_BOX: 'mystery-box',
  ACTIVITY: 'activity',
  AIRDROP: 'airdrop',
};

interface NavigationType {
  visibleMysteryBox?: boolean;
  visibleActivity?: boolean;
  visibleAirdrop?: boolean;
}

export const Navigation = ({ visibleMysteryBox, visibleActivity, visibleAirdrop }: NavigationType) => [
  {
    key: NAVIGATION_KEY.HOME,
    text: i18n?.t('header.home'),
    link: WEB_URL.HOME,
    isHash: false,
    children: [],
    visible: true,
  },
  {
    key: NAVIGATION_KEY.DISCOVER,
    text: i18n?.t('header.discover'),
    link: WEB_URL.DISCOVER,
    isHash: false,
    children: [],
    visible: true,
  },
  {
    key: NAVIGATION_KEY.MYSTERY_BOX,
    text: i18n?.t('header.mystery-box'),
    link: WEB_URL.BOX_EVENT,
    isHash: false,
    children: [],
    visible: !!visibleMysteryBox,
  },
  {
    key: NAVIGATION_KEY.AIRDROP,
    text: i18n?.t('airdrop.airdrop'),
    link: WEB_URL.AIRDROP,
    isHash: false,
    children: [],
    visible: !!visibleAirdrop,
  },
  {
    key: NAVIGATION_KEY.ACTIVITY,
    text: i18n?.t('header.activity'),
    link: WEB_URL.ACTIVITY,
    isHash: false,
    children: [],
    visible: !!visibleActivity,
  },
];

export const defaultNavigation = {
  key: '',
  text: '',
  link: '',
  isHash: false,
  children: [],
};
