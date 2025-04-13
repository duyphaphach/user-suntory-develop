import { BLOG_DATE_FORMAT, END_LOCK_TIME_FORMAT, NFT_FORMAT } from '@common//constant';
import { getNftRankIcon } from '@common//constant/box';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { NftCardType } from '@common//constant/type';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { useAppSelector } from '@common//customHook/store';
import ViewPlay from '@components//Base/ViewPlay';
import EllipsisText from '@components//EllipsisText';
import NftGameCard from '@components//Game/NftGameCard';
import CountDown, { CountDownProps } from '@components//pages/nft/Bid/BidInfo/CountDown';
import ResponsiveImage from '@components//ResponsiveImage';
import { Typography } from 'antd';
import moment from 'moment';
import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { selectThemeType } from 'redux/config/selector';
import { BreakPointMax } from 'styles';
import { renderNFTEdition } from '..';
import cx from 'classnames';
import { selectStoreInfo } from 'redux/preference/selector';
const { Title, Paragraph } = Typography;

type MyNftCardProps = {
  item: any;
  handleClickBox?: any;
  noBorder?: boolean;
} & NftCardType;

const MyNftCard = ({ item, type, handleClickBox, noBorder }: MyNftCardProps) => {
  const { t } = useTranslation('common');
  const store = useAppSelector(selectStoreInfo);

  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;

  const {
    name,
    total,
    urlCode,
    fileType,
    imageUrl,
    imageUrlS,
    imageUrlM,
    imageUrlL,
    openDate,
    rank,
    sellOrderId,
    endLockDate,
  } = item || {};
  const sizes = `(min-width: ${BreakPointMax.desktop_max}) 25vw, (min-width: ${BreakPointMax.mobile_max}) 50vw, 100vw`;
  const endLockDateFormat =
    endLockDate && moment().isBefore(moment(endLockDate)) ? moment(endLockDate).format(END_LOCK_TIME_FORMAT) : '';
  const renderItem = () => {
    if (isGameTheme) {
      return <NftGameCard item={item} sizes={sizes} isMyNft type={type} />;
    }
    return (
      <div className={cx('list__item--wrap', { 'list__item--wrap--no-border': noBorder })}>
        <div className="list__image--wrap">
          {fileType && [NFT_FORMAT.VIDEO, NFT_FORMAT.AUDIO].includes(fileType) && <ViewPlay />}
          {rank && <NftRankItem rank={rank} />}

          <div className="list__image">
            <ResponsiveImage
              className={'nft-preview__bg'}
              src={imageUrl}
              alt={name}
              imageUrlS={imageUrlS}
              imageUrlM={imageUrlM}
              imageUrlL={imageUrlL}
              sizes={sizes}
              hasWrapper
            />
            <div className="nft-preview__after" />
            <ResponsiveImage
              src={imageUrl}
              alt={name}
              imageUrlS={imageUrlS}
              imageUrlM={imageUrlM}
              imageUrlL={imageUrlL}
              sizes={sizes}
              hasWrapper
            />
          </div>
        </div>
        <div>
          {openDate && <CountDownOpenDate openDate={openDate} type="common-card" />}
          {!!endLockDateFormat && (
            <div className="end-lock-date">
              Transfer Ready: <b>{endLockDateFormat}</b>
            </div>
          )}
          <Title className="list__title">
            <EllipsisText text={name} />
          </Title>
          {type !== 'claimed-nft' && (
            <Paragraph className="list__edition">{renderNFTEdition(t, Number(total), type === 'box')}</Paragraph>
          )}
          {type === 'box' && (
            <div
              onClick={(e: any) => {
                e.stopPropagation();
              }}
            >
              <Link href={`${WEB_URL.BOX_EVENT}/${sellOrderId}`}>
                <a className="my-box__view-content" target="_blank">
                  {t('box.viewSeriresContent')}
                </a>
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  };

  const handleClick = () => {
    if (openDate && moment().isBefore(openDate)) {
      return;
    }
    return handleClickBox();
  };
  if (type === 'box') {
    return (
      <div onClick={handleClick} className="list__item">
        {renderItem()}
      </div>
    );
  }

  if (type === 'view-only') {
    return <div className="list__item">{renderItem()}</div>;
  }

  return (
    <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.NFT}/${urlCode}`)}>
      <a className="list__item">{renderItem()}</a>
    </Link>
  );
};

export default MyNftCard;

export const NftRankItem = ({ rank, className }: { rank: any; className?: string }) => (
  <div className={className || 'my-nft-rank-wrapper'}>
    <img src={getNftRankIcon[rank]} alt={rank} />
  </div>
);

type CountDownOpenDateProps = { openDate: any; callBackEnd?: any; prefixText?: string } & Pick<
  CountDownProps,
  'type' | 'className'
>;

export const CountDownOpenDate = ({
  openDate,
  type,
  className,
  callBackEnd,
  prefixText = 'box.openIn',
}: CountDownOpenDateProps) => {
  const [visible, setVisible] = useState(moment().isBefore(openDate));

  const onComplete = () => {
    setVisible(false);
    if (callBackEnd) {
      callBackEnd();
    }
  };

  return (
    <>
      {visible && (
        <CountDown
          currentSellOrder={{ startDate: openDate }}
          updateEventStatus={onComplete}
          type={type}
          className={className}
          prefixText={prefixText}
          noFireEmoji
          showDay={false}
        />
      )}
    </>
  );
};
