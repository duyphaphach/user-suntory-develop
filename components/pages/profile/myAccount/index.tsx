import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { Col, Row, Typography } from 'antd';
import { Formik, Form } from 'formik';
import copy from 'copy-to-clipboard';

import {
  CURRENT_WALLET,
  IMAGE_DEFAULT_FORMAT,
  IMAGE_MAX_SIZE,
  IMAGE_MAX_SIZE_MB,
  MAX_LENGTH_USERNAME_NAME,
} from 'common/constant';
import { useModal, useTimeout } from '@common//customHook';
import { updateAccountStart } from 'redux/profile/slice';
import { isEmpty, trim } from 'lodash';
import { useAppDispatch, useAppSelector } from 'common/customHook/store';
import { checkValueShippingAddressChange, getBase64, getLinkImgUrl, getPhoneNumberVal } from 'utils';
import showMessage from '@components//Message';
import IconCopy from 'public/svg/iconCopy';
import IconChecked from 'public/svg/iconChecked';
import AvatarFrame from 'public/images/avatar-frame.png';
import NfityButtonComponent from '@components//Base/Button';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import { defaultButton } from '@common//constant/buttonConfig';
import FormItem, { TYPE_INPUT } from '@components//FormItem';
import { profileSchema, profileSchemaCardano } from '@common//constant/validationSchema';
import listCountry from 'common/data/country.json';
import ShippingForm from '@components//ShippingForm';
import { selectAuthenAddress } from 'redux/home/selector';
import ModalConfirm from '@components//Base/Modal/ModalConfirm';
import { selectIsCardanoChain } from 'redux/preference/selector';

const { Title } = Typography;

const CopyToClipboard: FC<{ isCopied: boolean; onClick: any }> = ({ isCopied = false, onClick = null }) => {
  return isCopied ? <IconChecked className="icon-copy" /> : <IconCopy onClick={onClick} className="icon-copy" />;
};

const MyAccount: FC<{}> = () => {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();

  const {
    visible: visibleModalSaveChanges,
    onOpenModal: onOpenModalSaveChanges,
    onCloseModal: onCloseModalSaveChanges,
  } = useModal();

  const [isCopied, setIsCopied] = useState(false);
  const [isCopiedEmail, setIsCopiedEmail] = useState(false);
  const [shippingInfo, setShippingInfo] = useState<any>(null);

  const address: string = useAppSelector(selectAuthenAddress);
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);
  const currentWallet = useAppSelector((state) => state.AuthenSlice?.currentWallet);

  const [initialValues, setInitialValues] = useState<any>({
    avatar: '',
    file: '',
    address: '',
    username: '',
    email: '',
    phoneNumber: '',
    country: null,
    city: '',
    state: '',
    zipCode: '',
    streetAddress: '',
    prefixPhoneNumber: null,
  });

  const myAccount: any = useAppSelector((state) => state.profileSlice.account);

  useTimeout(() => {
    if (isCopied) {
      setIsCopied(false);
    }
    if (isCopiedEmail) {
      setIsCopiedEmail(false);
    }
  }, 3000).start();

  useEffect(() => {
    if (!isEmpty(myAccount)) {
      const {
        avatarUrl,
        networkAddress,
        username,
        contactEmail,
        nationality,
        phoneNumber,
        city,
        state,
        zipCode,
        streetAddress,
      } = myAccount || {};
      const { prefix, phoneVal } = getPhoneNumberVal(phoneNumber);
      const { code: country } = listCountry.find((item: any) => item.name === nationality) || {};

      setInitialValues((prevStates: any) => ({
        ...prevStates,
        file: avatarUrl,
        address: networkAddress,
        username,
        email: contactEmail ?? '',
        prefixPhoneNumber: prefix ?? null,
        phoneNumber: phoneVal ?? '',
        country: country || null,
        city: city ?? '',
        state: state ?? '',
        zipCode: zipCode ?? '',
        streetAddress: streetAddress ?? '',
      }));
    }
  }, [myAccount]);

  useEffect(() => {
    setInitialValues((prevStates: any) => ({ ...prevStates, address }));
  }, [address]);

  const handleCopy = (value: string) => () => {
    copy(value);
    setIsCopied(true);
  };
  const handleCopyEmail = (value: string) => () => {
    copy(value);
    setIsCopiedEmail(true);
  };

  const onBlur = (setFieldValue: any) => (e: any) => {
    const { name, value } = e.target;

    setFieldValue(name, trim(value));
  };

  const callbackError = (error?: any) => {
    const code = error?.errorCode.split('_')[1];
    if (code) {
      showMessage('error', t(`message.E${code}`));
    }
  };

  const handleSubmit = (values: any) => {
    const formData = new FormData();
    const { file, username, email, city, country: countryCode, phoneNumber, state, streetAddress, zipCode } = values;
    const { dial_code: phonePrefix, name: country } = listCountry.find((item: any) => item.code === countryCode) || {};
    const phone = phonePrefix || phoneNumber ? `(${phonePrefix}) ${phoneNumber}` : '';

    const isEditShippingAddress = checkValueShippingAddressChange(initialValues, values);

    formData.append('file', file ?? '');
    formData.append('username', trim(username));
    formData.append('email', trim(email));
    formData.append('phone', trim(phone));
    formData.append('country', trim(country));
    formData.append('city', trim(city));
    formData.append('state', trim(state));
    formData.append('streetAddress', trim(streetAddress));
    formData.append('zipCode', trim(zipCode));

    if (!isEditShippingAddress) {
      dispatch(
        updateAccountStart({
          data: formData,
          callbackSuccess: () => {
            showMessage('success', t('message.S5'));
          },
          callbackError,
        }),
      );
    } else {
      setShippingInfo(formData);
      onOpenModalSaveChanges();
    }
  };

  const onConfirmModalSaveChanges = () => {
    dispatch(
      updateAccountStart({
        data: shippingInfo,
        callbackSuccess: () => {
          showMessage('success', t('message.S57'));
          onCloseModalSaveChanges();
        },
        callbackError,
      }),
    );
  };

  const onChangeFile = (setFieldValue: any) => (file: any) => {
    getBase64(file.originFileObj, (imageUrl: string) => {
      setFieldValue('avatar', imageUrl);
    });
    setFieldValue('file', file.originFileObj);
  };

  return (
    <div className="my-account">
      <div className="head-title">{t('header.profile_myAccount')}</div>
      <div className="my-account__container">
        <Formik
          initialValues={initialValues}
          onSubmit={handleSubmit}
          enableReinitialize
          validationSchema={isCardanoChain ? profileSchemaCardano(t) : profileSchema(t)}
        >
          {({ values, setFieldValue }) => (
            <Form className="default-form">
              <p className="my-account__row__title">{t('my_account.text_avatar')}</p>
              <Row gutter={24} className="row-upload">
                <Col>
                  <div className="ant-image">
                    <img className="ant-image-img my-account__frame" src={AvatarFrame} />
                    {(values.avatar || getLinkImgUrl(values.file)) && (
                      <img
                        className="ant-image-img my-account__avatar"
                        src={values.avatar || getLinkImgUrl(values.file)}
                      />
                    )}
                  </div>
                </Col>
                <Col>
                  <div className="upload__right">
                    <FormItem
                      name="avatar"
                      typeInput={TYPE_INPUT.UPLOAD}
                      onChange={onChangeFile(setFieldValue)}
                      maxSize={IMAGE_MAX_SIZE}
                      listFileTypeSupport={IMAGE_DEFAULT_FORMAT}
                      maxSizeMB={IMAGE_MAX_SIZE_MB}
                    />
                    <div className="upload__right__text">{t('my_account.text_max_file_size')}</div>
                    <div className="upload__right__text">{t('my_account.text_format_file')}</div>
                  </div>
                </Col>
              </Row>
              {currentWallet === CURRENT_WALLET.WEB2 && (
                <FormItem
                  name="emailWeb2"
                  label={t('login.yourEmail')}
                  labelClassName="my-account__row__title"
                  disabled
                  suffix={<CopyToClipboard isCopied={isCopiedEmail} onClick={handleCopyEmail(myAccount?.email)} />}
                  className="input__address"
                  value={myAccount?.email}
                />
              )}

              <FormItem
                name="address"
                label={t('my_account.text_address')}
                labelClassName="my-account__row__title"
                disabled
                prefix={<img src={storeNetworkInfo?.icon} className="address-prefix" />}
                suffix={<CopyToClipboard isCopied={isCopied} onClick={handleCopy(values.address)} />}
                className="input__address"
              />

              <FormItem
                name="username"
                placeholder={t('my_account.placeholder_username')}
                label={t('my_account.text_username')}
                labelClassName="my-account__row__title"
                maxLength={MAX_LENGTH_USERNAME_NAME}
                onBlur={onBlur(setFieldValue)}
              />
              {!isCardanoChain && (
                <>
                  <Title level={3}>{t('shipping.information')}</Title>

                  <ShippingForm setFieldValue={setFieldValue} onBlur={onBlur} />
                </>
              )}

              <NfityButtonComponent
                data={{
                  ...defaultButton,
                  fontSize: 16,
                }}
                type="submit"
                className="button-submit"
              >
                {t('common.button_save')}
              </NfityButtonComponent>
            </Form>
          )}
        </Formik>

        <ModalConfirm
          visible={visibleModalSaveChanges}
          onClose={onCloseModalSaveChanges}
          title={t('common.saveChanges')}
          content={t('shipping.saveChangesDesc')}
          onConfirm={onConfirmModalSaveChanges}
        />
      </div>
    </div>
  );
};

export default MyAccount;
