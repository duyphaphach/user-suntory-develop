import { useEffect, FC } from 'react';
import { useTranslation, withTranslation } from 'next-i18next';
import { GetServerSideProps } from 'next';
import { Image, Typography } from 'antd';
import { useRouter } from 'next/router';

import Layout from '@components//Layout';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';
import PasswordImg from 'public/images/password_page.png';
import { selectPublishStatus } from 'redux/preference/selector';
import Button from '@components//Base/Button';
import Modal from 'components/Base/Modal';
import { useModal } from '@common//customHook';
import EnterPasswordModal from '@components//pages/password/ModalEnterPassword';
import { PUBLISH_STATUS } from '@common//constant';
import { defaultButton } from '@common//constant/buttonConfig';
import withServerSideProps from 'hoc/serverSideProps';
import { handleDynamicUrl, WEB_URL } from '@common//constant/url';

const { Title, Paragraph } = Typography;

const PasswordPage: FC<any> = ({ host }) => {
  const { t } = useTranslation('common');
  const publishStatus = useAppSelector(selectPublishStatus);
  const storeInfo = useAppSelector(selectStoreInfo);
  const { visible, onOpenModal, onCloseModal } = useModal();
  const router = useRouter();

  const { name: storePublishName, message, status } = publishStatus;

  useEffect(() => {
    if (status === PUBLISH_STATUS.PUBLISH) {
      router.replace(handleDynamicUrl(storeInfo?.domain, WEB_URL.HOME));
    }
  }, [status]);

  return (
    <Layout notShowHeader notShowFooter {...storeInfo}>
      <section className="container password">
        <div className="password__section">
          <Image src={PasswordImg} alt="Enter Password" preview={false} />
          <Title level={1}>{storePublishName}</Title>
          <Title level={5}>{t('common.unpublish_comingsoon')}</Title>
          <Paragraph>{message}</Paragraph>
          <Button
            handleOnClick={onOpenModal}
            data={{
              ...defaultButton,
              fontSize: 16,
              lineHeight: 16,
            }}
          >
            {t('password.enter_with_password')}
          </Button>
          <Modal
            showIconClose
            visible={visible}
            wrapClassName="header__modal"
            width={545}
            destroyOnClose
            handleOnCancel={onCloseModal}
          >
            <EnterPasswordModal host={storeInfo?.domain} />
          </Modal>
        </div>
      </section>
    </Layout>
  );
};

export default withTranslation('common')(PasswordPage);

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => {
  const { ctx, props } = context || {};
  const host = ctx?.req?.headers?.host || '';

  return {
    props: {
      ...props,
      host,
    },
  };
}, true);
