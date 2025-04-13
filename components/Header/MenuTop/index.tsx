import { Menu } from 'antd';
import { Link as ScrollLink } from 'react-scroll';
import { MenuMode } from 'antd/lib/menu';
import cx from 'classnames';
import { useRouter } from 'next/router';
import { NavigationItem } from '../Drawer';
import Anchor from '@components//Anchor';
import { selectStoreInfo } from 'redux/preference/selector';
import { useAppSelector } from '@common//customHook/store';
import { SUBCRIPTION_PLAN } from '@common//constant/subcriptionPlan';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
const { SubMenu, Item } = Menu;

type MenutopProps = {
  handleRedirectHomePage: (hash: any) => void;
  navigation: NavigationItem[];
  mode: MenuMode | undefined;
  activeElement?: string;
  isAllowSetHash?: boolean;
};

const MenuTop: React.FC<MenutopProps> = ({
  handleRedirectHomePage,
  navigation,
  mode,
  activeElement,
  isAllowSetHash,
}) => {
  const router = useRouter();
  const { pathname: current } = router;
  const store = useAppSelector(selectStoreInfo);
  const isProPlan = store?.subscriptionData?.packageType === SUBCRIPTION_PLAN.STANDARD; // pro plan

  const DEFAULT_MENU_PROPS = {
    smooth: true,
    duration: 500,
    offset: -105,
  };

  const RenderLink = (item: any) => {
    const { key, isHash, text, className } = item;
    let { link } = item;
    link = handleDynamicUrl(store?.domain, link);

    const onClickLink = (item: any) => (event: any) => {
      const { link } = item;
      const { asPath } = router;
      if (link === asPath) {
        event.preventDefault();
      }
    };

    return (
      <Item key={key || link}>
        {isHash ? (
          <ScrollLink
            to={link}
            onClick={() => handleRedirectHomePage(link)}
            className={cx({
              active: activeElement === link && isAllowSetHash,
            })}
            {...DEFAULT_MENU_PROPS}
          >
            {text}
          </ScrollLink>
        ) : (
          <Anchor
            link={link}
            wrappedByLink
            className={cx({
              active: current === link,
            })}
          >
            {/* <div onClick={onClickLink(item)}>{text}</div> */}
            <div className={className}>{text}</div>
          </Anchor>
        )}
      </Item>
    );
  };

  return (
    <Menu mode={mode as any} disabledOverflow={true}>
      {navigation
        .filter((e) => {
          return ![WEB_URL.BOX_EVENT, WEB_URL.BURN_REDEEM, WEB_URL.AIRDROP].includes(e.link);
        })
        .map((nav: any) => {
          return nav.children.length ? (
            <SubMenu
              key={nav.key}
              popupClassName="submenu"
              title={mode === 'inline' ? nav.text : <span>{nav.text}</span>}
            >
              {nav.children.map((child: any) => RenderLink(child))}
            </SubMenu>
          ) : (
            RenderLink(nav)
          );
        })}
    </Menu>
  );
};

export default MenuTop;
