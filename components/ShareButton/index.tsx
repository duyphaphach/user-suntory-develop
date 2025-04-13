import { FC, useState } from 'react';
import { Popover, Button } from 'antd';
import { FacebookShareButton, TwitterShareButton, TelegramShareButton } from 'react-share';

import IconShare from 'public/svg/iconShare';
import IconFacebook from 'public/svg/iconFacebook';
import IconTwitter from 'public/svg/iconTwitter';
import IconTelegram from 'public/svg/iconTelegram';
import { getLocation } from 'utils';
import { useAppSelector } from '@common//customHook/store';
import { selectThemeType } from 'redux/config/selector';

const ListShareButton: FC<{ url?: string }> = ({ url }) => {
  const shareUrl = url || getLocation();

  return (
    <div className="button-share__list">
      <FacebookShareButton url={shareUrl}>
        <IconFacebook /> Facebook
      </FacebookShareButton>
      <TwitterShareButton url={shareUrl}>
        <IconTwitter />
        Twitter
      </TwitterShareButton>
      <TelegramShareButton url={shareUrl}>
        <IconTelegram />
        Telegram
      </TelegramShareButton>
    </div>
  );
};

const ShareButton = ({ url }: { url?: any }) => {
  const themeType = useAppSelector(selectThemeType);

  const [visibleSharePopover, setVisibleSharePopover] = useState(false);

  const handleVisibleSharePopoverChange = (visible: boolean) => {
    setVisibleSharePopover(visible);
  };

  return (
    <Popover
      content={<ListShareButton url={url} />}
      visible={visibleSharePopover}
      onVisibleChange={handleVisibleSharePopoverChange}
      placement="bottomRight"
      overlayClassName="button-share__container"
      trigger="click"
    >
      <Button icon={<IconShare themeType={themeType} />} className="button-share" />
    </Popover>
  );
};

export default ShareButton;
