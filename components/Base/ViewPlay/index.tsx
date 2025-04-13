import React from 'react';
import cx from 'classnames';
import IconPlay from 'public/svg/icon_play.svg';
import IconPlayGame from 'public/svg/cam_game.svg';
import { useAppSelector } from '@common//customHook/store';
import { selectThemeType } from 'redux/config/selector';
import { THEME_TYPE } from '@common//constant/themeSetting';

const ViewPlay = ({ className }: { className?: any }) => {
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;
  return (
    <div className={cx('view-play-wrap', className)}>
      <img src={isGameTheme ? IconPlayGame : IconPlay} />
    </div>
  );
};

export default ViewPlay;
