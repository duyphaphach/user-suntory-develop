import { THEME_TYPE } from '@common//constant/themeSetting';
import * as React from 'react';
import { FC } from 'react';

const IconShare: FC<any> = ({ themeType, ...props }) => {
  if (themeType === THEME_TYPE.GAME_THEME) {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path
          d="M11.6667 6.66732V3.33398L17.5 9.16732L11.6667 15.0007V11.584C7.5 11.584 4.58333 12.9173 2.5 15.834C3.33333 11.6673 5.83333 7.50065 11.6667 6.66732Z"
          fill="#777E90"
        />
      </svg>
    );
  }

  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M11.6667 6.66732V3.33398L17.5 9.16732L11.6667 15.0007V11.584C7.5 11.584 4.58333 12.9173 2.5 15.834C3.33333 11.6673 5.83333 7.50065 11.6667 6.66732Z"
        fill="#777E90"
      />
    </svg>
  );
};

export default IconShare;
