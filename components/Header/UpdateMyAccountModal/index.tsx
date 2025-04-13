import { useTranslation } from 'next-i18next';
import { Button, Typography } from 'antd';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { Formik, Form } from 'formik';
import FormItem from '@components//FormItem';
import NfityButtonComponent from '@components//Base/Button';
import { MAX_LENGTH_EMAIL_INPUT, MAX_LENGTH_USERNAME_NAME, USERNAME_REGEX, WHITE_SPACE_REGEX } from '@common//constant';
import { trim } from 'lodash';
import { updateAccountStart } from 'redux/profile/slice';
import showMessage from '@components//Message';
import { defaultButton } from '@common//constant/buttonConfig';

const { Title } = Typography;

type MyAccountModalProps = {
  onSkipUpdateAccount: any;
  toggleModal: any;
};

const MyAccountModal: React.FC<MyAccountModalProps> = ({ onSkipUpdateAccount, toggleModal }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const initialValues = {
    username: '',
    email: '',
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string().nullable().trim().email(t('message.E1')),
    username: Yup.string().nullable().trim().matches(USERNAME_REGEX, t('message.E44')).min(4, t('message.E21')),
  });

  const onBlur = (setFieldValue: any) => (e: any) => {
    const { name, value } = e.target;

    setFieldValue(name, trim(value));
  };

  const onChangeUsername = (setFieldValue: any) => (e: any) => {
    const { name, value } = e.target;

    if (WHITE_SPACE_REGEX.test(value)) {
      return setFieldValue(name, '');
    }

    setFieldValue(name, value);
  };

  const callbackSuccess = () => {
    showMessage('success', t('message.S5'));

    if (!toggleModal) {
      return;
    }

    toggleModal();
  };

  const callbackError = (error?: any) => {
    const code = error?.errorCode.split('_')[1];
    if (code) {
      showMessage('error', t(`message.E${code}`));
    }
  };

  const onSubmit = (data: any) => {
    const formData = new FormData();
    const { username, email } = data;

    formData.append('username', trim(username));
    formData.append('email', trim(email));

    dispatch(updateAccountStart({ data: formData, callbackSuccess, callbackError }));
  };

  const handleSkipUpdateAccount = () => {
    if (!onSkipUpdateAccount) {
      return;
    }

    onSkipUpdateAccount();
  };

  return (
    <div className="my-account-modal default-form">
      <Formik initialValues={initialValues} onSubmit={onSubmit} validationSchema={validationSchema}>
        {({ values, setFieldValue }) => (
          <Form className="my-account-modal__container">
            <Title className="title">{t('my_account.modal_title')}</Title>
            <FormItem
              name="username"
              placeholder={t('my_account.placeholder_username')}
              label={t('my_account.text_username')}
              maxLength={MAX_LENGTH_USERNAME_NAME}
              containerClassName="field-username"
              value={values.username}
              onChange={onChangeUsername(setFieldValue)}
              onBlur={onBlur(setFieldValue)}
            />
            <FormItem
              name="email"
              label={t('my_account.text_email')}
              placeholder={t('my_account.placeholder_email')}
              maxLength={MAX_LENGTH_EMAIL_INPUT}
              containerClassName="field-email"
              onBlur={onBlur(setFieldValue)}
            />
            <div className="form-button">
              <NfityButtonComponent
                data={{
                  ...defaultButton,
                  fontSize: 16,
                }}
                type="submit"
                className="button-submit"
                disabled={!values.email && !values.username}
              >
                {t('my_account.text_update')}
              </NfityButtonComponent>
              <Button type="link" onClick={handleSkipUpdateAccount}>
                {`${t('my_account.text_skip')} >>>`}
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default MyAccountModal;
