import { SOCIAL_LINK } from '@common//constant';
import Twitter from 'public/svg/Twitter.svg';
import Medium from 'public/svg/Medium.svg';
import Website from 'public/svg/iconWebsite.svg';
import Youtube from 'public/svg/Youtube.svg';
import Instagram from 'public/svg/InstagramSquare.svg';
import Facebook from 'public/svg/Facebook.svg';

export const renderSocialLink = (link: any, index: number) => {
  const { type, url } = link;
  switch (type) {
    case SOCIAL_LINK.YOUTUBE:
      return (
        <a target="_blank" href={url} rel="noreferrer" key={index}>
          <img src={Youtube} alt={type} className="artist-social__logo" />
        </a>
      );
    case SOCIAL_LINK.INSTAGRAM:
      return (
        <a target="_blank" href={url} rel="noreferrer" key={index}>
          <img src={Instagram} alt={type} className="artist-social__logo" />
        </a>
      );
    case SOCIAL_LINK.FACEBOOK:
      return (
        <a target="_blank" href={url} rel="noreferrer" key={index}>
          <img src={Facebook} alt={type} className="artist-social__logo" />
        </a>
      );
    case SOCIAL_LINK.TWITTER:
      return (
        <a target="_blank" href={url} rel="noreferrer" key={index}>
          <img src={Twitter} alt={type} className="artist-social__logo" />
        </a>
      );
    case SOCIAL_LINK.MEDIUM:
      return (
        <a target="_blank" href={url} rel="noreferrer" key={index}>
          <img src={Medium} alt={type} className="artist-social__logo" />
        </a>
      );
    case SOCIAL_LINK.WEBSITE:
      return (
        <a target="_blank" href={url} rel="noreferrer" key={index}>
          <img src={Website} alt={type} className="artist-social__logo" />
        </a>
      );

    default:
      return (
        <a target="_blank" href={url} rel="noreferrer" key={index}>
          <img src={Website} alt={type} />
        </a>
      );
  }
};
