import React from 'react';
import classnames from 'classnames';
import Anchor from '@components//Anchor';
import { handleDynamicUrl } from '@common//constant/url';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';
import { RightOutlined } from '@ant-design/icons';

export const Content: React.FC<{ item: any; classNames?: any; position?: any }> = ({ item, classNames, position }) => {
  const store = useAppSelector(selectStoreInfo);
  const link = handleDynamicUrl(store?.domain, item?.buttonLink);

  return (
    <div className={classnames('content', classNames, { 'align-center': position === 'center' })}>
      <div className="content-wrapper">
        <div>
          {item?.titleNote && <div className="title-note">{item?.titleNote}</div>}
          {item?.logoImage && <img src={item?.logoImage} className="logo-image" alt="logo-image" />}
          <h3 className={classnames('title', { 'align-center': position === 'center' })}>{item?.text}</h3>
        </div>
        <div>
          <p className="subText">{item?.subText}</p>
          <div className="navigate-link">
            {item?.buttonText && (
              <Anchor link={link} className="button-link" wrappedByLink={link ? true : false}>
                {item?.buttonText}
              </Anchor>
            )}
            {item?.learnMore && (
              <Anchor link={link} className="learn-more-link" wrappedByLink={link ? true : false}>
                Learn More
                <RightOutlined />
              </Anchor>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
