import { Row } from 'antd';
import { useTranslation } from 'react-i18next';

import { buttonSecondary } from '@common//constant/buttonConfig';
import { useModal } from '@common//customHook';
import NfityButtonComponent from '@components//Base/Button';
import NfitifyModalComponent from '@components//Base/Modal';

const NftOriginLinkButton = ({ originNftLink }: any) => {
  const { t } = useTranslation('common');
  const { visible, onOpenModal, onCloseModal } = useModal();

  if (!originNftLink) return null;
  return (
    <>
      <Row align="middle" justify="center" className="nft__information__btn--view-link">
        <NfityButtonComponent
          handleOnClick={onOpenModal}
          data={{
            ...buttonSecondary,
          }}
        >
          {t('nft_detail.viewOriginalLink')}
        </NfityButtonComponent>
      </Row>
      <NfitifyModalComponent
        visible={visible}
        handleOnCancel={onCloseModal}
        wrapClassName="header__modal nft__information__iframe-modal"
        width={545}
      >
        <iframe src={originNftLink} className="nft__information__iframe-preview-link" />
        <Row align="middle" justify="center" className="nft__information__btn--view-link">
          <a target="_blank" rel="noreferrer" href={originNftLink}>
            <NfityButtonComponent
              data={{
                ...buttonSecondary,
              }}
            >
              {t('nft_detail.viewFullLink')}
            </NfityButtonComponent>
          </a>
        </Row>
      </NfitifyModalComponent>
    </>
  );
};

export default NftOriginLinkButton;
