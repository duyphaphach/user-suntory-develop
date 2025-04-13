import { Typography } from 'antd';
import { Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import { number, object } from 'yup';

import NfitifyModalComponent from '@components//Base/Modal';
import ResellInput from './ResellInput';
import { useAppSelector } from '@common//customHook/store';
import { selectIsCardanoChain, selectStoreFee } from 'redux/preference/selector';
import { checkNftCreateByArtist } from 'utils/resell';
import { getResellCardanoSchema, getResellSchema } from '@common//constant/validationSchema';
import ResellInputCardano from './ResellInputCardano';

const { Title } = Typography;

const initFormVal = {
  cryptoUnit: 'nftify',
  quantity: null,
  price: null,
};

const initFormValCardano = {
  cryptoUnit: 'cardano',
  quantity: 1,
  price: null,
};

const ModalResell = ({
  visibleModalResell,
  onCloseModalResell,
  nft,
  onApproveToken,
  onSubmitResell,
  resellDataNft,
  statusApproveToken,
  formikResellModalRef,
}: {
  visibleModalResell: boolean;
  onCloseModalResell: any;
  nft: any;
  onApproveToken: any;
  onSubmitResell: any;
  resellDataNft: any;
  statusApproveToken: any;
  formikResellModalRef?: any;
}) => {
  const { t } = useTranslation('common');
  const royaltyFee = nft?.royaltyFee;
  const isImportedNft = nft?.isImportedNft;
  const storeFee = useAppSelector(selectStoreFee);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);
  const isNftCreateByArtist = checkNftCreateByArtist(nft);

  const onSubmit = (values: any) => {
    onSubmitResell(values);
  };

  const maxQuantity = resellDataNft?.numberOfCopies || 0;

  const createResellSchema = () => getResellSchema(t, maxQuantity);
  const createResellCardanoSchema = () => getResellCardanoSchema(t, maxQuantity);

  return (
    <NfitifyModalComponent
      showIconClose
      visible={visibleModalResell}
      handleOnCancel={onCloseModalResell}
      wrapClassName="header__modal resell-modal"
      width={544}
      destroyOnClose
    >
      <Title className="title">{t('resell.title')}</Title>
      <Formik
        initialValues={isCardanoChain ? initFormValCardano : initFormVal}
        onSubmit={onSubmit}
        validationSchema={isCardanoChain ? createResellCardanoSchema : createResellSchema}
        enableReinitialize
        innerRef={formikResellModalRef}
      >
        {({
          values,
          setFieldValue,
        }: {
          values: any;
          setFieldValue: any;
          errors: any;
          setTouched: any;
          setFieldError: any;
        }) => {
          return (
            <>
              {isCardanoChain ? (
                <ResellInputCardano
                  values={values}
                  setFieldValue={setFieldValue}
                  royaltyFee={royaltyFee}
                  statusApprove={statusApproveToken}
                  onApproveToken={onApproveToken}
                  maxQuantity={maxQuantity}
                  nft={nft}
                  storeFee={storeFee}
                  isNftCreateByArtist={isNftCreateByArtist}
                  isImportedNft={isImportedNft}
                />
              ) : (
                <ResellInput
                  values={values}
                  setFieldValue={setFieldValue}
                  royaltyFee={royaltyFee}
                  statusApprove={statusApproveToken}
                  onApproveToken={onApproveToken}
                  maxQuantity={maxQuantity}
                  nft={nft}
                  storeFee={storeFee}
                  isNftCreateByArtist={isNftCreateByArtist}
                  isImportedNft={isImportedNft}
                />
              )}
            </>
          );
        }}
      </Formik>
    </NfitifyModalComponent>
  );
};

export default ModalResell;
