import { Typography } from 'antd';
import { Formik, Form } from 'formik';
import { useTranslation } from 'react-i18next';
import NfitifyModalComponent from '@components//Base/Modal';
import NfityButtonComponent from '@components//Base/Button';
import { defaultButton } from '@common//constant/buttonConfig';
import FormItem, { TYPE_INPUT } from '@components//FormItem';
import { CURRENT_WALLET, MAX_LENGTH_TOTAL_COPIES, VERIFY_CODE_TYPE } from '@common//constant';
import { createTransferSchema } from '@common//constant/validationSchema';
import { MAX_LENGTH_INPUT } from '@common//constant';
import { useState } from 'react';
import VerifyOTP from '@components//Header/VerifyOTP';
import { postWeb2GetOtpApi } from 'services/Authentication';
import { useAppSelector } from '@common//customHook/store';
import { selectChainId } from 'redux/preference/selector';

const { Title } = Typography;

const ModalTransfer = ({
  visibleModalTransfer,
  onCloseModalTransfer,
  onSubmitTransfer,
  resellDataNft,
  account,
  statusApproveNftBico,
  useBiconomy,
  onApproveTokenTransferBico,
  formikTransferModalRef,
  onWeb2Transfer,
}: {
  visibleModalTransfer: boolean;
  onCloseModalTransfer: any;
  onSubmitTransfer: any;
  resellDataNft: any;
  account: any;
  statusApproveNftBico: boolean;
  useBiconomy: boolean;
  onApproveTokenTransferBico: any;
  formikTransferModalRef: any;
  onWeb2Transfer: (x: any) => void;
}) => {
  const { t } = useTranslation('common');
  const [step, setStep] = useState(1);
  const [values, setValues] = useState<any>({});
  const currentAccount: any = useAppSelector((state) => state.profileSlice.account);
  const currentWallet = useAppSelector((state) => state.AuthenSlice?.currentWallet);

  const chainId: number = useAppSelector(selectChainId);
  const initFormVal = {
    quantity: null,
    walletAddress: null,
  };

  const maxQuantity = resellDataNft?.numberOfCopies || 0;

  const handleGetOtp = async (email: string, values: any) => {
    const response = await postWeb2GetOtpApi({ email, chainId, type: VERIFY_CODE_TYPE.TRANSFER });
    if (response?.meta?.code === 0) {
      setStep(2);
      setValues(values);
    }
  };

  const handleSubmit = async (values: any) => {
    if (CURRENT_WALLET.WEB2 === currentWallet) {
      await handleGetOtp(currentAccount?.email, values);
    } else {
      onSubmitTransfer(values);
    }
  };

  const handleTransfer = async () => {
    await onWeb2Transfer(values);
  };

  const onBack = () => {
    setStep(1);
  };

  return (
    <NfitifyModalComponent
      showIconClose
      visible={visibleModalTransfer}
      handleOnCancel={onCloseModalTransfer}
      wrapClassName="header__modal transfer-modal"
      width={544}
      destroyOnClose
      afterClose={() => {
        setStep(1);
      }}
    >
      {step === 1 && (
        <>
          <Title className="title">{t('transfer.transferNft')}</Title>
          <Formik
            initialValues={initFormVal}
            onSubmit={handleSubmit}
            validationSchema={createTransferSchema({
              t,
              maxQuantity,
              account: CURRENT_WALLET.WEB2 === currentWallet ? currentAccount?.networkAddress : account,
            })}
            innerRef={formikTransferModalRef}
          >
            {({ values, setFieldValue }: { setFieldValue: any; values: any }) => {
              const onSetMaxQuantity = () => {
                setFieldValue('quantity', maxQuantity);
              };
              return (
                <Form className="default-form transfer-form">
                  <FormItem
                    required
                    typeInput={TYPE_INPUT.NUMBER}
                    thousandSeparator
                    maxLength={MAX_LENGTH_TOTAL_COPIES}
                    decimalScale={0}
                    label={t('nft_detail.quantity')}
                    name="quantity"
                    placeholder={t('transfer.transferQuantityLabel')}
                    inputProps={{
                      suffix: (
                        <NfityButtonComponent
                          data={{
                            ...defaultButton,
                            fontSize: 15,
                          }}
                          handleOnClick={onSetMaxQuantity}
                        >
                          {t('common.max')}
                        </NfityButtonComponent>
                      ),
                    }}
                  />
                  <FormItem
                    required
                    label={t('nft_detail.column_wallet_address')}
                    name="walletAddress"
                    placeholder={t('transfer.transferWalletAddressLabel')}
                    maxLength={MAX_LENGTH_INPUT}
                  />

                  {currentWallet !== CURRENT_WALLET.WEB2 && useBiconomy && !statusApproveNftBico && (
                    <NfityButtonComponent
                      data={{
                        ...defaultButton,
                        fontSize: 16,
                        minHeight: '48px',
                      }}
                      className="resell-form__btn-submit"
                      handleOnClick={() => onApproveTokenTransferBico(values)}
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
                    disabled={useBiconomy && !statusApproveNftBico && currentWallet !== CURRENT_WALLET.WEB2}
                  >
                    {t('common.transfer')}
                  </NfityButtonComponent>
                </Form>
              );
            }}
          </Formik>
        </>
      )}
      {step === 2 && (
        <VerifyOTP
          initialEmail={currentAccount?.email}
          callbackSuccess={handleTransfer}
          onBack={onBack}
          disableLogin
          className="otp-tranfer"
        />
      )}
    </NfitifyModalComponent>
  );
};

export default ModalTransfer;
