import { MAX_REVEAL_BOX_AMOUNT } from '@common//constant/box';
import { defaultButton } from '@common//constant/buttonConfig';
import { revealBoxSchema } from '@common//constant/validationSchema';
import { useAppSelector } from '@common//customHook/store';
import NfityButtonComponent from '@components//Base/Button';
import NfitifyModalComponent, { ModalType } from '@components//Base/Modal';
import { ActionForModalType } from '@components//Base/Modal/ActionForModalConfirm';
import FormItem, { TYPE_INPUT } from '@components//FormItem';
import BoxEdition from '@components//pages/mystery-box/BoxEdition';
import { Button, Col, Row, Typography } from 'antd';
import { Form, Formik } from 'formik';
import { useTranslation } from 'next-i18next';
import IncreaseIcon from 'public/svg/plus-icon.svg';
import DecreaseIcon from 'public/svg/subtract-icon.svg';
import { selectStoreNetworkInfo } from 'redux/config/selector';

const { Title } = Typography;

type ModalSubmitType = {
  initialValues?: any;
  data: any;
  statusApproveToken: any;
  handleApprove: any;
} & ActionForModalType &
  ModalType;

const ModalConfirmRevealBox = ({
  visible,
  onClose,
  onConfirm,
  data,
  statusApproveToken,
  handleApprove,
}: ModalSubmitType) => {
  const { t } = useTranslation('common');
  const networkInfo = useAppSelector(selectStoreNetworkInfo);
  const { ownerNumberNft: total, imageUrl, nftName } = data;

  const handleJustifyVal = (values: any, setFieldValue: any, isIncrease?: boolean) => () => {
    const preVal = Number(values.total);
    const justifyVal = isIncrease ? 1 : -1;
    if ((isIncrease && preVal >= total) || (!isIncrease && preVal < 2)) {
      return;
    }
    setFieldValue('total', preVal + justifyVal);
  };

  return (
    <NfitifyModalComponent
      visible={visible}
      handleOnCancel={onClose}
      wrapClassName="header__modal confirm-modal"
      width={545}
      destroyOnClose
      showIconClose
    >
      <Title className="title">{t('box.title')}</Title>
      <Formik
        onSubmit={onConfirm}
        initialValues={{ total: total > MAX_REVEAL_BOX_AMOUNT ? MAX_REVEAL_BOX_AMOUNT : total }}
        validationSchema={revealBoxSchema(t, total, networkInfo?.name)}
      >
        {({ setFieldValue, values }) => (
          <Form className="default-form">
            <div className="confirm-modal__content">
              <div className="modal-confirm__reveal-box">
                <img className="modal-confirm__reveal-box__img" src={imageUrl} alt="" />
                <div className="modal-confirm__reveal-box__info">
                  <div className="modal-confirm__reveal-box__info__name">{nftName}</div>
                  <BoxEdition className="modal-confirm__reveal-box__info__edition" available={total} showEditionOnly />
                </div>

                <Row justify="space-between" gutter={12} className="modal-confirm__reveal-box__input" wrap={false}>
                  <Col>
                    <Button type="ghost" onClick={handleJustifyVal(values, setFieldValue)}>
                      <img src={DecreaseIcon} alt="-" />
                    </Button>
                  </Col>
                  <Col flex={1}>
                    <FormItem name="total" typeInput={TYPE_INPUT.NUMBER} decimalScale={0} thousandSeparator />
                  </Col>
                  <Col>
                    <Button type="ghost" onClick={handleJustifyVal(values, setFieldValue, true)}>
                      <img src={IncreaseIcon} alt="+" />
                    </Button>
                  </Col>
                </Row>
              </div>
              {statusApproveToken === false && (
                <NfityButtonComponent
                  data={{
                    ...defaultButton,
                    fontSize: 16,
                    minHeight: '48px',
                  }}
                  className="resell-form__btn-submit"
                  handleOnClick={handleApprove}
                >
                  {t('resell.approveToken')}
                </NfityButtonComponent>
              )}

              <NfityButtonComponent
                data={{
                  ...defaultButton,
                  fontSize: 16,
                  minHeight: '48px',
                }}
                className="resell-form__btn-submit"
                type="submit"
                loading={statusApproveToken === null}
                disabled={!statusApproveToken || values.total === '0'}
              >
                {t('box.revealBox')}
              </NfityButtonComponent>
            </div>
          </Form>
        )}
      </Formik>
    </NfitifyModalComponent>
  );
};

export default ModalConfirmRevealBox;
