import { Typography } from 'antd';
import { NFT_FORMAT } from '@common//constant';
import ViewPlay from '../Base/ViewPlay';
import ResponsiveImage from '../ResponsiveImage';
import NftCardBidInfo from './NftCardBidInfo';
import EllipsisText from '../EllipsisText';
import RenderEditionText from './RenderEditionText';
import RenderPriceInfo from './RenderPriceInfo';
import { getHasHighestBid, getImgByTheme } from 'utils';
import { useAppSelector } from '@common//customHook/store';
import { selectThemeType } from 'redux/config/selector';
import { CountDownOpenDate, NftRankItem } from '../pages/profile/myNFT/MyNftCard';
import { NftCardProps } from '@common//constant/type';
import RenderInfoItem from './RenderInfoItem';
import { ListItemType, OPEN_IN_TEXT } from '.';
import { match } from 'ts-pattern';

const { Title, Paragraph } = Typography;

const NftDefaultCard = ({
  item,
  sizes,
  isOnAuction,
  updateEventStatus,
  isHistoryPage,
  price,
  itemType,
}: NftCardProps) => {
  const themeType = useAppSelector(selectThemeType);
  const { imageUrl, imageUrlS, imageUrlM, imageUrlL, fileType, sellOrder, rank, openDate } = item || {};

  const imgUrl = getImgByTheme(imageUrl, themeType);
  const hasHighestBid = getHasHighestBid(sellOrder);

  return (
    <div className="list__item--wrap">
      <div className="list__image--wrap">
        {fileType && [NFT_FORMAT.VIDEO, NFT_FORMAT.AUDIO].includes(fileType) && <ViewPlay />}
        <div className="list__image">
          {rank && <NftRankItem rank={rank} />}
          <ResponsiveImage
            className={'nft-preview__bg'}
            src={imgUrl}
            alt={item.name}
            imageUrlS={imageUrlS}
            imageUrlM={imageUrlM}
            imageUrlL={imageUrlL}
            sizes={sizes}
            hasWrapper
          />
          <div className="nft-preview__after" />
          <ResponsiveImage
            src={imgUrl}
            alt={item.name}
            imageUrlS={imageUrlS}
            imageUrlM={imageUrlM}
            imageUrlL={imageUrlL}
            sizes={sizes}
            hasWrapper
          />
        </div>
      </div>
      {isOnAuction ? (
        <NftCardBidInfo item={item} updateEventStatus={updateEventStatus} />
      ) : (
        <div>
          <Title ellipsis className="list__title">
            <EllipsisText text={item.name} />
          </Title>

          {match(itemType)
            .with(ListItemType.AIRDROP, () => <RenderInfoItem item={item} itemType={itemType} />)
            .with(ListItemType.BURN_REDEEM, () => <RenderInfoItem item={item} itemType={itemType} />)
            .otherwise(() => (
              <>
                <Paragraph className="list__edition">
                  <RenderEditionText item={item} editionOnly={isHistoryPage} />
                </Paragraph>
                <RenderPriceInfo item={item} price={price} hasHighestBid={hasHighestBid} />
              </>
            ))}

          {openDate && (
            <CountDownOpenDate
              openDate={openDate}
              type="game-card"
              className="nft-game-card__countdown"
              prefixText={itemType ? OPEN_IN_TEXT[itemType] : ''}
            />
          )}
        </div>
      )}
    </div>
  );
};
export default NftDefaultCard;
