import { FC } from 'react';
import { Row, Col, Space } from 'antd';
import Link from 'next/link';
import { FacebookShareButton, TwitterShareButton, TelegramShareButton } from 'react-share';
import { useTranslation } from 'next-i18next';

import Email from 'public/svg/email_white.svg';
import Phone from 'public/svg/phone_white.svg';
import { getLocation } from 'utils';
import IconFacebook from 'public/svg/iconFacebook';
import IconTwitter from 'public/svg/iconTwitter';
import IconTelegram from 'public/svg/iconTelegram';

const TopBar: FC<any> = ({ config }) => {
  const { t } = useTranslation('common');
  const { showTopBar, email, phone } = config || {};
  const { name: emailText, link: emailLink } = email || {};
  const { name: phoneText, link: phoneLink } = phone || {};

  const tags = '#nftify #nftifyNFT #nftstore #sellNFT #nftify4nftcon';
  const quote = `${t('event.quote1')}`;
  const quoteTelegram = `${quote} ${tags}`;

  return (
    <div className="top-bar">
      <div className="container">
        {t('event.tag')}
        <Row justify="end" gutter={22} align="middle">
          {/* {emailText && (
            <Col>
              <Space>
                <img src={Email} alt="Email" />
                <Link href={emailLink}>{emailText}</Link>
              </Space>
            </Col>
          )}

          {phoneText && (
            <Col>
              <Space>
                <img src={Phone} alt="Phone" />
                <Link href={phoneLink}>{phoneText}</Link>
              </Space>
            </Col>
          )} */}
          <Space>
            <FacebookShareButton url={getLocation()} quote={quote} hashtag={tags}>
              <IconFacebook />
            </FacebookShareButton>

            <TwitterShareButton
              url={getLocation()}
              title={quote}
              hashtags={['nftify', 'nftifyNFT', 'nftstore', 'sellNFT', 'nftify4nftcon']}
            >
              <IconTwitter />
            </TwitterShareButton>

            <TelegramShareButton url={getLocation()} title={quoteTelegram}>
              <IconTelegram />
            </TelegramShareButton>
          </Space>
        </Row>
      </div>
    </div>
  );
};

export default TopBar;
