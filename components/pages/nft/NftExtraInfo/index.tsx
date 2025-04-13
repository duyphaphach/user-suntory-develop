import { Space } from 'antd';
import cx from 'classnames';
import { useTranslation } from 'react-i18next';
import Lock from 'public/svg/lock';
import { NftRankItem } from '../../profile/myNFT/MyNftCard';
import { isNil } from 'lodash';

const NftExtraInfo = ({
  hasUnlockableContent,
  hasPhysicalItem,
  clickableContent,
  openModalUnlockableContent,
  openModalPhysicalItem,
  rank,
  className,
}: {
  hasUnlockableContent: boolean;
  hasPhysicalItem: boolean;
  clickableContent?: boolean;
  openModalUnlockableContent?: any;
  openModalPhysicalItem?: any;
  rank?: any;
  className?: any;
}) => {
  const { t } = useTranslation('common');
  return (
    <>
      {(hasUnlockableContent || hasPhysicalItem || !isNil(rank)) && (
        <Space size={8} className={className}>
          {hasUnlockableContent && (
            <div className={cx('nft__unlockable', { 'nft--unlock': clickableContent })}>
              <Space size={6} onClick={openModalUnlockableContent}>
                <Lock />
                <span>{t('nft_detail.unlockableContent')}</span>
              </Space>
            </div>
          )}
          {hasPhysicalItem && (
            <div className="nft__unlockable nft--unlock">
              <Space className="nft__physical-item" onClick={openModalPhysicalItem}>
                <span>{t('nft_detail.physicalItem')}</span>
              </Space>
            </div>
          )}

          {rank && (
            <div className="nft__unlockable nft--unlock">
              <NftRankItem rank={rank} className="nft__rank" />
            </div>
          )}
        </Space>
      )}
    </>
  );
};
export default NftExtraInfo;
