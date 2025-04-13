import { FC } from 'react';
import { Button } from 'antd';
import { useSectionBgColor } from '@common//customHook/theme';
import Anchor from '@components//Anchor';

type CollectionProps = {
  sectionId: string;
  sectionConfig: any;
  layoutConfig: any;
};

const BUTTON_TYPE: any = {
  DEFAULT: '',
  OUT_LINE: 'outline',
  TEXT_LINK: 'textLink',
};

const BUTTON_TYPE_CLASS: any = {
  [BUTTON_TYPE.DEFAULT]: 'primary',
  [BUTTON_TYPE.OUT_LINE]: 'ghost',
  [BUTTON_TYPE.TEXT_LINK]: 'link',
};

const RichText: FC<CollectionProps> = ({ sectionId, sectionConfig }) => {
  const { richTextDesc, richTextTitle, richTextButtonLabel, link, btnLinkType } = sectionConfig || {};
  const bgColor = useSectionBgColor(sectionConfig?.styles);

  return (
    <section id={sectionId} className="align-center rich-text__container" style={{ backgroundColor: bgColor }}>
      <div className="container">
        <h1 className="rich-text__title align-center w-100">{richTextTitle}</h1>
        <div className="rich-text__desc center-flex-item">
          <p>{richTextDesc}</p>
        </div>
        {richTextButtonLabel && (
          <Button type={BUTTON_TYPE_CLASS[btnLinkType]} className={'rich-text__button-link'}>
            {link ? (
              <Anchor link={link} wrappedByLink>
                <p className={btnLinkType === BUTTON_TYPE.DEFAULT ? 'text-default' : 'text-outline'}>
                  {richTextButtonLabel}
                </p>
              </Anchor>
            ) : (
              <p className={btnLinkType === BUTTON_TYPE.DEFAULT ? 'text-default' : 'text-outline'}>
                {richTextButtonLabel}
              </p>
            )}
          </Button>
        )}
      </div>
    </section>
  );
};

export default RichText;
