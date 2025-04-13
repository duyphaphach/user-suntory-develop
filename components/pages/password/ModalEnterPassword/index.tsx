import { useEffect } from 'react';
import { useTranslation } from 'next-i18next';
import { Typography } from 'antd';
import * as Yup from 'yup';
import { Formik, Form } from 'formik';
import FormItem, { TYPE_INPUT } from '@components//FormItem';
import NfityButtonComponent from '@components//Base/Button';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { selectStoreInfo, selectUserInputPassword } from 'redux/preference/selector';
import { MAX_LENGTH_INPUT, PUBLISH_PASSWORD } from '@common//constant';
import { useRouter } from 'next/router';
import { setCookie } from 'nookies';
import { verifyPassword } from 'redux/preference/slice';
import { defaultButton } from '@common//constant/buttonConfig';
import { handleDynamicUrl, WEB_URL } from '@common//constant/url';

const { Title } = Typography;

type EnterPasswordModalProps = {
  host: string;
};

const EnterPasswordModal: React.FC<EnterPasswordModalProps> = ({ host }) => {
  const { t } = useTranslation('common');
  const userInputPassword = useAppSelector(selectUserInputPassword);
  const storeInfo = useAppSelector(selectStoreInfo);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const initialValues = {
    password: '',
  };

  const validationSchema = Yup.object().shape({
    password: Yup.string().required(t('message.E26', { fieldName: t('common.password') })),
  });

  useEffect(() => {
    if (!!userInputPassword) {
      setCookie(null, PUBLISH_PASSWORD, userInputPassword, { path: '/' });
      router.replace(handleDynamicUrl(storeInfo?.domain, WEB_URL.HOME));
    }
  }, [userInputPassword, router]);

  const onSubmit = (values: any) => {
    const { password } = values;

    dispatch(verifyPassword({ query: { password }, host }));
  };

  return (
    <div className="my-account-modal default-form password-modal">
      <Formik initialValues={initialValues} onSubmit={onSubmit} validationSchema={validationSchema}>
        {() => (
          <Form className="my-account-modal__container">
            <Title className="title">{t('publish.modal_title')}</Title>
            <FormItem
              required
              name="password"
              placeholder={t('publish.password_placeholder')}
              label={t('common.password')}
              typeInput={TYPE_INPUT.PASSWORD}
              maxLength={MAX_LENGTH_INPUT}
            />
            <NfityButtonComponent
              data={{
                ...defaultButton,
                fontSize: 16,
              }}
              type="submit"
            >
              {t('publish.enter_store')}
            </NfityButtonComponent>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EnterPasswordModal;
