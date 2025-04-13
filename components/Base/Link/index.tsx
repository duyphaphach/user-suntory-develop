import styled from 'styled-components';
import Link from 'next/link';
import { Image, Tooltip } from 'antd';

import Email from 'public/svg/Email_Support.svg';
import Twitter from 'public/svg/Twitter.svg';
import Medium from 'public/svg/Medium.svg';
import Telegram from 'public/svg/Telegram.svg';
import Discord from 'public/svg/Discord.svg';
import Instagram from 'public/svg/Instagram.svg';
import WhatsApp from 'public/svg/whatsApp_setting.svg';
import Website from 'public/svg/website_icon.svg';
import Tel from 'public/svg/call.svg';
import { isExternalLink } from 'utils';

const StyledNfityLink = styled(Link)``;

type StyleProps = {
  name?: string;
  link?: string;
  img?: 'email' | 'twitter' | 'medium' | 'telegram' | 'discord' | 'instagram' | 'whatsApp' | 'website';
};
interface NfityNfityLinkProps {
  data: StyleProps;
}

const NfityLinkComponent: React.FC<NfityNfityLinkProps> = ({ data }) => {
  const GetLinkImage = (image: any) => {
    const linkImages = {
      email: <Image preview={false} className="link__image" width={18} height={18} src={Email} alt="Email" />,
      tel: <Image preview={false} className="link__image" width={18} height={18} src={Tel} alt="Tel" />,
      twitter: <Image preview={false} width={36} height={36} src={Twitter} alt="Twitter" />,
      medium: <Image preview={false} width={36} height={36} src={Medium} alt="Medium" />,
      telegram: <Image preview={false} width={36} height={36} src={Telegram} alt="Telegram" />,
      discord: <Image preview={false} width={36} height={36} src={Discord} alt="Discord" />,
      instagram: <Image preview={false} width={36} height={36} src={Instagram} alt="Instagram" />,
      whatsApp: <Image preview={false} width={36} height={36} src={WhatsApp} alt="WhatsApp" />,
      website: <Image preview={false} width={36} height={36} src={Website} alt="Website" />,
    } as any;

    return linkImages[image] || null;
  };

  const ellipsisText = (type = '', text?: string) => {
    if (!['email', 'tel'].includes(type)) {
      return text;
    }

    const textLength = text?.length || 0;
    if (textLength > 4) {
      let lastText;
      let firstText;

      if (text?.includes('@')) {
        const textArray = text?.split('@');
        lastText = `@${textArray[1]}`;
        firstText = textArray[0];
      } else {
        lastText = text?.slice(-3);
        firstText = text?.slice(0, textLength - 3);
      }
      return (
        <Tooltip placement="topLeft" title={text}>
          <span className="ellipsis-text">
            <span className="elip">{firstText}</span>
            <span className="indent">{lastText}</span>
          </span>
        </Tooltip>
      );
    }
    return (
      <Tooltip placement="topLeft" title={text}>
        <span className="ellipsis-text">
          <span className="elip">{text}</span>
        </span>
      </Tooltip>
    );
  };

  const renderContent = () => (
    <>
      <span>{GetLinkImage(data.img)}</span>
      {ellipsisText(data.img, data.name)}
    </>
  );

  return data.link ? (
    <StyledNfityLink href={data.link}>
      {isExternalLink(data.link) ? (
        <a target="_blank" rel="noreferrer">
          {renderContent()}
        </a>
      ) : (
        <a>{renderContent()}</a>
      )}
    </StyledNfityLink>
  ) : null;
};

export default NfityLinkComponent;
