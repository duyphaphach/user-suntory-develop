import Link from 'next/link';
import { useRouter } from 'next/router';
import { isExternalLink } from 'utils';

interface AnchorProps {
  className?: any;
  href?: any;
  link?: any;
  children: any;
  wrappedByLink?: boolean;
}

const Anchor = ({ href, link, className, children, wrappedByLink }: AnchorProps) => {
  const isExternal = isExternalLink(link);
  const { locale } = useRouter();
  if (wrappedByLink) {
    return (
      <Link href={href || link || ''} locale={locale}>
        {isExternal ? (
          <a className={className} rel="noreferrer">
            {children}
          </a>
        ) : (
          <a className={className}>{children}</a>
        )}
      </Link>
    );
  }
  return (
    <>
      {isExternal ? (
        <a className={className} href={link} rel="noreferrer">
          {children}
        </a>
      ) : (
        <a className={className} href={link || 'javascript:void(0)'}>
          {children}
        </a>
      )}
    </>
  );
};

export default Anchor;
