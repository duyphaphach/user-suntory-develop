import { LoadingOutlined } from '@ant-design/icons';
import Icon from '@ant-design/icons';
import { useAppSelector } from '@common//customHook/store';
import { selectThemeType } from 'redux/config/selector';
import { THEME_TYPE } from '@common//constant/themeSetting';
import GameLoading from 'public/svg/gameLoading.png';
import { Image } from 'antd';

const LoadingIcon = () => {
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;

  if (isGameTheme) {
    return <Icon component={() => <Image preview={false} src={GameLoading} alt="" />} className="anticon-spin" />;
  }

  return <LoadingOutlined spin style={{ fontSize: 40 }} />;
};

export default LoadingIcon;
