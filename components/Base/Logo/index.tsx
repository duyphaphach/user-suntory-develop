import { DARK_MODE, LIGHT_MODE } from '@common//constant';
import { useAppSelector } from '@common//customHook/store';
import { selectCurrentTheme } from '@components//Header/selector';
import { useEffect, useState } from 'react';
import { selectStoreName } from 'redux/config/selector';
import { selectStoreInfo } from 'redux/preference/selector';
import styled from 'styled-components';
import LagrangeLogo from 'public/lagrange/lagrange_logo.png';
import NftMkpLogo from 'public/marketplace/logo-nft-mkp.png';
import { checkCustomTheme, checkMkpTheme } from 'utils';
import { useRouter } from 'next/router';
const StyledNftifyLogo = styled.div<StyleProps>`
  color: var(--color_text_title);
  font-weight: 600;
  font-size: 26px;
  line-height: 32px;
  height: auto;
  display: flex;
  align-items: center;
  z-index: 10;
  max-width: 400px;
  overflow: hidden;
  word-break: break-word;
  text-align: left;
  ${({ fullWidth }) => {
    return (
      fullWidth &&
      `
      max-width: none;
      width: fit-content;
      margin: 0 auto;

      &::after {
        display: none;
      }
      
      & + div {
        max-width: none !important;
        text-align: center
      }
    `
    );
  }}

  img {
    height: auto;
    width: ${({ width }) => width && `${width}px`};
  }
`;

type StyleProps = {
  text?: string;
  type?: string;
  image?: string;
  imageDarkMode?: string;
  imageLightMode?: string;
  color?: string;
  fullWidth?: boolean;
  width?: number;
};

interface NftifyLogoProps {
  data: StyleProps;
}

const DEFAULT_LOGO_WIDTH = 32;

const NfitifyLogoComponent: React.FC<NftifyLogoProps> = ({ data }) => {
  const router = useRouter();
  const { color, fullWidth, image, imageLightMode, imageDarkMode, text, width = DEFAULT_LOGO_WIDTH } = data || {};
  const { asPath } = router;

  const currentTheme = useAppSelector(selectCurrentTheme);
  const storeName = useAppSelector(selectStoreName);
  const store = useAppSelector(selectStoreInfo);
  const isCustomTheme = checkCustomTheme(asPath);
  const isMkpTheme = checkMkpTheme(asPath);

  const [logo, setLogo] = useState<any>();

  const widthImage = isCustomTheme || isMkpTheme ? 146 : width;

  useEffect(() => {
    if (currentTheme === DARK_MODE) {
      setLogo(imageDarkMode || imageLightMode || image);
    } else {
      setLogo(imageLightMode || imageDarkMode || image);
    }
    if (isCustomTheme) {
      setLogo(LagrangeLogo);
    }
    if (isMkpTheme) {
      setLogo(NftMkpLogo);
    }
  });

  return logo || storeName ? (
    <StyledNftifyLogo className="logo" color={color} fullWidth={fullWidth} width={widthImage}>
      {logo ? <img src={logo} alt={text} /> : storeName}
    </StyledNftifyLogo>
  ) : null;
};

export default NfitifyLogoComponent;
