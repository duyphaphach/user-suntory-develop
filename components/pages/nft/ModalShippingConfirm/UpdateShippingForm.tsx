import { profileSchema } from '@common//constant/validationSchema';
import { useAppSelector } from '@common//customHook/store';
import ActionForModalConfirm from '@components//Base/Modal/ActionForModalConfirm';
import ShippingForm from '@components//ShippingForm';
import { Form, Formik } from 'formik';
import { trim } from 'lodash';
import { useTranslation } from 'react-i18next';
import { getPhoneNumberVal } from 'utils';
import listCountry from 'common/data/country.json';
import { selectUserInfo } from 'redux/profile/selector';

const UpdateShippingForm = ({ onsubmit, onClose }: { onsubmit: any; onClose: any }) => {
  const { t } = useTranslation();
  const accountInfo: any = useAppSelector(selectUserInfo);
  const { contactEmail, phoneNumber, streetAddress, state, city, nationality, zipCode } = accountInfo || {};
  const { prefix, phoneVal } = getPhoneNumberVal(phoneNumber);
  const { code: country } = listCountry.find((item: any) => item.name === nationality) || {};
  const initialValues = {
    email: contactEmail,
    phoneNumber: phoneVal,
    country,
    city,
    state,
    zipCode,
    streetAddress,
    prefixPhoneNumber: prefix,
  };
  const onBlur = (setFieldValue: any) => (e: any) => {
    const { name, value } = e.target;

    setFieldValue(name, trim(value));
  };
  return (
    <Formik initialValues={initialValues} onSubmit={onsubmit} enableReinitialize validationSchema={profileSchema(t)}>
      {({ setFieldValue }) => (
        <Form className="default-form">
          <ShippingForm setFieldValue={setFieldValue} onBlur={onBlur} />
          <ActionForModalConfirm
            className="modal-shipping__action"
            onCancel={onClose}
            confirmBtn={t('common.button_save')}
            submit
          />
        </Form>
      )}
    </Formik>
  );
};
export default UpdateShippingForm;
