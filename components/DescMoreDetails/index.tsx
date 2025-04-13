import Link from 'next/link';
import { FC, useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { WEB_URL, handleDynamicUrl } from '@common//constant/url';

import icon_loadmore from 'public/svg/icon_loadmore.svg';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';

const sliceText = (text: string, maxCharacter: number) => {
  const spaceIndex = maxCharacter + text.slice(maxCharacter, maxCharacter + 10).indexOf(' ');
  return text.slice(0, spaceIndex);
};

const DescMoreDetails: FC<{
  descClassName?: string;
  text: any;
  maxCharacter: number;
  url?: string;
  moreDetailClassName?: string;
  viewMoreText: string;
  isLoadMoreItem?: boolean;
}> = ({ descClassName, text, maxCharacter, url, moreDetailClassName, viewMoreText, isLoadMoreItem }) => {
  const { t } = useTranslation('common');
  const store = useAppSelector(selectStoreInfo);
  const [viewMore, setViewMore] = useState(false);

  const length = text?.length || 0;

  const [heightTextFull, setHeightTextFull] = useState(0);
  const [heightTextLess, setHeightTextLess] = useState(0);

  const refTextFull = useRef<any>();
  const refTextLess = useRef<any>();
  const ref = useRef<any>();

  useEffect(() => {
    refTextFull.current && setHeightTextFull(refTextFull.current.clientHeight);
    refTextLess.current && setHeightTextLess(refTextLess.current.clientHeight);
  }, [viewMore, refTextFull.current, refTextLess.current]);

  const onLessScroll = () => {
    setViewMore(!viewMore);
  };

  useEffect(() => {
    if (!viewMore) {
      window.scrollTo(0, 0);
    }
  }, [viewMore]);

  if (length > maxCharacter) {
    return (
      <div className="description-wrap" ref={ref}>
        {isLoadMoreItem ? (
          <span
            className={`${descClassName} ${descClassName}--${viewMore}`}
            dangerouslySetInnerHTML={{ __html: text }}
            // style={{ maxHeight: `${viewMore ? `${heightTextFull}px` : `${heightTextLess}px`}` }}
            style={{ maxHeight: `${viewMore ? `${heightTextFull}px` : `${100}px`}` }} // hard code 100px for case not view more
          />
        ) : (
          <span
            className={descClassName}
            dangerouslySetInnerHTML={{ __html: viewMore ? text : sliceText(text, maxCharacter) + '<span>...</span>' }}
          />
        )}

        {!viewMore ? (
          <span className={moreDetailClassName}>
            {url ? (
              <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.NFT}/${url}`)}>{t(viewMoreText)}</Link>
            ) : (
              <>
                {isLoadMoreItem ? (
                  <img src={icon_loadmore} alt={icon_loadmore} onClick={() => onLessScroll()} />
                ) : (
                  <span onClick={() => setViewMore(true)}>{t(viewMoreText)}</span>
                )}
              </>
            )}
          </span>
        ) : (
          isLoadMoreItem && (
            <span className={`${moreDetailClassName} ${viewMore}`}>
              {isLoadMoreItem && <img src={icon_loadmore} alt={icon_loadmore} onClick={() => setViewMore(!viewMore)} />}
            </span>
          )
        )}
        {isLoadMoreItem && (
          <>
            <div
              className={`${descClassName}--hidden `}
              ref={refTextFull}
              dangerouslySetInnerHTML={{ __html: text }}
            ></div>
            <div
              className={`${descClassName}--hidden ${descClassName}--hidden--less `}
              ref={refTextLess}
              dangerouslySetInnerHTML={{ __html: text }}
            ></div>
          </>
        )}
      </div>
    );
  }
  return <div className={descClassName} dangerouslySetInnerHTML={{ __html: text }} />;
};
export default DescMoreDetails;
