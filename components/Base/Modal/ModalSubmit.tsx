import { Typography } from 'antd';
import { useTranslation } from 'next-i18next';
import NfitifyModalComponent, { ModalType } from '@components//Base/Modal';
import ActionForModalConfirm, { ActionForModalType } from './ActionForModalConfirm';
import { Form, Formik } from 'formik';

const { Title } = Typography;

type ModalSubmitType = { initialValues?: any } & ActionForModalType & ModalType;

const ModalSubmit = ({
  visible,
  onClose,
  title,
  content,
  cancelBtn,
  confirmBtn,
  onConfirm,
  showIconClose = true,
  notShowCancel,
  initialValues,
}: ModalSubmitType) => {
  const { t } = useTranslation('common');

  return (
    <NfitifyModalComponent
      visible={visible}
      handleOnCancel={onClose}
      wrapClassName="header__modal confirm-modal"
      width={545}
      destroyOnClose
      showIconClose={showIconClose}
    >
      <Title className="title">{title}</Title>
      <Formik onSubmit={onConfirm} initialValues={initialValues}>
        {({}) => (
          <Form className="default-form">
            <p className="confirm-modal__content">{content}</p>
            <ActionForModalConfirm
              onCancel={onClose}
              cancelBtn={cancelBtn}
              confirmBtn={confirmBtn}
              notShowCancel={notShowCancel}
              submit
            />
          </Form>
        )}
      </Formik>
    </NfitifyModalComponent>
  );
};

export default ModalSubmit;
