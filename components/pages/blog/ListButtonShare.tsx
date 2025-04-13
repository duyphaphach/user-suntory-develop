import IconFacebook from 'public/svg/iconFacebook';
import IconTelegram from 'public/svg/iconTelegram';
import IconTwitter from 'public/svg/iconTwitter';
import { FacebookShareButton, TelegramShareButton, TwitterShareButton } from 'react-share';
import { getLocation } from 'utils';

const ListButtonShare = () => {
  return (
    <div className="button-share__list--vertical">
      <TwitterShareButton url={getLocation()}>
        <IconTwitter />
      </TwitterShareButton>
      <TelegramShareButton url={getLocation()}>
        <IconTelegram />
      </TelegramShareButton>
      <FacebookShareButton url={getLocation()}>
        <IconFacebook />
      </FacebookShareButton>
    </div>
  );
};
export default ListButtonShare;
