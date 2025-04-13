import { FC, useRef } from 'react';
import { useTranslation } from 'next-i18next';
import { Form, Formik, FormikProps } from 'formik';
import FormItem from '@components//FormItem';
import { Button, Col, Row } from 'antd';
import { MAX_LENGTH_INPUT } from '@common//constant';
import { useAppDispatch } from '@common//customHook/store';
import { addSubscribeEmailStart } from 'redux/preference/slice';
import { subscribeEmailSchema } from '@common//constant/validationSchema';
import { useSectionBgColor } from '@common//customHook/theme';

type CollectionProps = {
  sectionId: string;
  sectionConfig: any;
  layoutConfig: any;
};

type FormModel = {
  email: string;
};

const EmailSubcribe: FC<CollectionProps> = ({ sectionId, sectionConfig, layoutConfig }) => {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();
  const formikRef = useRef<FormikProps<FormModel>>(null);
  const { emailBox, emailTitle, subtitle, buttonLabel } = sectionConfig || {};
  const bgColor = useSectionBgColor(sectionConfig?.styles);

  return (
    <section
      id={sectionId}
      className="collection_container align-center email-subscribe"
      style={{ backgroundColor: bgColor }}
    >
      <div className="container">
        <div className="title align-center w-100 break-word">{emailTitle}</div>
        <div className="desc">{subtitle}</div>
        <Formik
          innerRef={formikRef}
          validationSchema={subscribeEmailSchema(t)}
          initialValues={{ email: '' }}
          onSubmit={(value: any) => {
            dispatch(
              addSubscribeEmailStart({
                value,
                callback: () => {
                  formikRef?.current?.setFieldValue('email', '', false);
                },
              }),
            );
          }}
        >
          {() => (
            <Form className="email-input">
              <Row gutter={[12, 12]} justify="space-between">
                <Col flex={1}>
                  <FormItem
                    placeholder={emailBox || t('my_account.placeholder_email')}
                    name="email"
                    maxLength={MAX_LENGTH_INPUT}
                  />
                </Col>
                <Col>
                  <Button className="theme-btn" htmlType="submit">
                    {buttonLabel || t('common.subscribe')}
                  </Button>
                </Col>
              </Row>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
};

export default EmailSubcribe;
