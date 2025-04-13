import { FC } from 'react';
import { Image } from 'antd';
import Link from 'next/link';

import { StyledContainer } from '../../index.styled';
import { NFT_FORMAT } from '@common//constant';
import ViewPlay from 'components/Base/ViewPlay';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { selectStoreInfo } from 'redux/preference/selector';
import { useAppSelector } from '@common//customHook/store';

type HighlightImageProps = {
  data?: any;
  order?: any;
};

const HighlightImage: FC<HighlightImageProps> = ({ data, order }) => {
  const { fileType, urlCode, imageUrl, name, imageUrlL } = data || {};
  const imageLink = imageUrlL || imageUrl;
  const store = useAppSelector(selectStoreInfo);
  return (
    <StyledContainer order={order} className="highlight__nft">
      {fileType && [NFT_FORMAT.VIDEO, NFT_FORMAT.AUDIO].includes(fileType) && <ViewPlay />}
      <div className="nft-wrap">
        {urlCode ? (
          <>
            <img src={imageLink} className="nft-preview__bg" alt={`${name} background`} />
            <div className="nft-preview__after" />
            <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.NFT}/${urlCode}`)}>
              <a>
                <img className="nft-preview__img-content" src={imageLink} alt={name} />
              </a>
            </Link>
          </>
        ) : (
          <Image src={imageLink} alt={name} preview={false} />
        )}
      </div>
    </StyledContainer>
  );
};

export default HighlightImage;
