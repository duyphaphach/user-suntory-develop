import { FC } from 'react';
import { Spin, Typography } from 'antd';
import { useTranslation } from 'react-i18next';

import NfitifyModalComponent from '@components//Base/Modal';
import Warning from 'public/svg/warning.svg';
import SignRequestIcon from 'public/images/sign_request_create.png';
import LoadingIcon from '@components//LoadingIcon';

const ModalListingNftCardano: FC<{
  visible: boolean;
  onClose?: any;
}> = ({ visible, onClose }) => {
  const { t } = useTranslation('common');
  return (
    <NfitifyModalComponent
      visible={visible}
      handleOnCancel={onClose}
      wrapClassName="header__modal buy-now__modal modal-form__vertical"
      width={545}
      destroyOnClose
      showIconClose={false}
    >
      <div className="complete">
        <Typography className="complete__title">{t('resellCardano.listingTitle')}</Typography>
        <div className="complete__notice">
          <div className="complete__notice__header">
            <img src={Warning} alt="notice" />
            {t('common.notice')}
          </div>
          <div className="complete__notice__content text-left">{t('resellCardano.listingNoticeContent')}</div>
        </div>
        <Typography className="complete__description">{t('resellCardano.listingContent')}</Typography>
        <img className="complete__image" src={SignRequestIcon} />
        <Spin indicator={<LoadingIcon />} />
      </div>
    </NfitifyModalComponent>
  );
};

export default ModalListingNftCardano;
