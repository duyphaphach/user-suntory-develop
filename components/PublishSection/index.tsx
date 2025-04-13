import { useAppSelector } from '@common//customHook/store';
import { FC, useEffect, useState } from 'react';
import { selectIsShowStorePublishButton, selectUserInputPassword } from 'redux/preference/selector';
import cx from 'classnames';
import { Row, Col, Space, Typography, Button } from 'antd';
import { useTranslation } from 'next-i18next';
import Warning from 'public/svg/warning.svg';
import Close from 'public/svg/close_gray.svg';
import Link from 'next/link';

const { Title, Paragraph } = Typography;

const PublishSection: FC<any> = () => {
  const { t } = useTranslation('common');
  const [togglePublishSection, setTogglePublishSection] = useState(false);
  const password = useAppSelector(selectUserInputPassword);
  const isShowPublicButton = useAppSelector(selectIsShowStorePublishButton);

  useEffect(() => {
    if (isShowPublicButton) {
      setTimeout(() => {
        setTogglePublishSection(true);
      }, 1000);
    }
  }, [isShowPublicButton]);

  return isShowPublicButton ? (
    <section
      className={cx('publish__section', {
        'toggle--on': !!togglePublishSection,
      })}
    >
      <Row gutter={[0, 20]} className="container" justify="space-between" align="middle">
        <Col xs={23} xl={21}>
          <Space align="center">
            <img src={Warning} alt="Warning" />
            <div>
              <Title level={5}>{t('publish.unpublish_title')}</Title>
              <Paragraph>
                {t('publish.unpublish_desc', {
                  password,
                })}
              </Paragraph>
            </div>
          </Space>
        </Col>
        <Link href={`${process.env.NEXT_PUBLIC_STORE_URL}/setting/general`}>
          <Button>{t('publish.unpublish_btn')}</Button>
        </Link>
        <img
          onClick={() => setTogglePublishSection(false)}
          className="publish__section__close"
          src={Close}
          alt="Close"
        />
      </Row>
    </section>
  ) : null;
};

export default PublishSection;
