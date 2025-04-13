import { useAppSelector } from '@common//customHook/store';
import { useSectionBgColor } from '@common//customHook/theme';
import Anchor from '@components//Anchor';
import Paragraph from 'antd/lib/typography/Paragraph';
import React from 'react';
import { selectConfig } from 'redux/config/selector';

const Announcement: React.FC = () => {
  const layoutConfig = useAppSelector(selectConfig);
  const { extraSection } = layoutConfig || {};
  const { announcement } = extraSection || {};
  const bgColor = useSectionBgColor(announcement?.styles);
  if (!announcement?.text) return null;
  return (
    <section className="announcement" style={{ backgroundColor: bgColor }}>
      <div className="title">
        <Anchor link={announcement?.link}>
          <Paragraph ellipsis={{ rows: 2, tooltip: true }}>{announcement?.text}</Paragraph>
        </Anchor>
      </div>
    </section>
  );
};

export default Announcement;
