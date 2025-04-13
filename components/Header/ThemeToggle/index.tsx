import { FC, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { Button } from 'antd';

import Darkmode from 'public/svg/dark_mode';
import Lightmode from 'public/svg/light_mode';
import { selectPreviewMode } from 'redux/preview/selector';
import { selectIsDarkmode } from '../selector';
import { changeMode, setIsDisableThemeButton } from '../slice';

const ThemeToggle: FC<any> = ({ disabledSwitchMode }) => {
  const isDarkmode = useAppSelector(selectIsDarkmode);
  const previewMode = useAppSelector(selectPreviewMode);

  const dispatch = useAppDispatch();

  const handleChangeTheme = () => {
    dispatch(changeMode(previewMode));
  };

  useEffect(() => {
    dispatch(setIsDisableThemeButton(disabledSwitchMode));
  }, [disabledSwitchMode]);

  return !disabledSwitchMode ? (
    <Button className="change-theme" onClick={handleChangeTheme} aria-label="toggle theme button">
      {isDarkmode ? <Lightmode /> : <Darkmode />}
    </Button>
  ) : null;
};

export default ThemeToggle;
