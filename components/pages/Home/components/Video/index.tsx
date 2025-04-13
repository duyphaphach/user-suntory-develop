import { FC, useEffect, useState } from 'react';
import { Typography } from 'antd';
import cx from 'classnames';
import ReactPlayer from 'react-player';

import { useSectionBgColor, useSettingHeader } from '@common//customHook/theme';
import { BANNER_DISPLAY_TYPE } from '@common//constant/themeSetting';

import IconPlayVideo from 'public/svg/icon_play_video.svg';
import { selectPreviewMode } from 'redux/preview/selector';
import { useAppSelector } from '@common//customHook/store';
import NoData from '@components//NoData';

const { Title } = Typography;

const VideoSection: FC<any> = ({ sectionId, sectionConfig, layoutConfig }) => {
  const [dataVideo, setDataVideo] = useState<any>({});
  const [ErrVideo, setErrVideo] = useState(false);

  const { displayType = BANNER_DISPLAY_TYPE.FIXED, videoUrl, altText } = dataVideo || {};
  const { title, isAlignMiddle } = useSettingHeader(layoutConfig);
  const previewMode = useAppSelector<boolean>(selectPreviewMode);
  const bgColor = useSectionBgColor(sectionConfig?.styles);

  useEffect(() => {
    setDataVideo(sectionConfig);
  }, [sectionConfig]);

  useEffect(() => {
    setErrVideo(false);
  }, [videoUrl]);

  return (
    <div style={{ backgroundColor: bgColor }}>
      <div
        className={cx({
          container: displayType === BANNER_DISPLAY_TYPE.FIXED,
        })}
      >
        <section id={sectionId} className={cx('section__video', {})}>
          <Title
            level={3}
            className={cx('title', {
              'align-center w-100': isAlignMiddle,
              container: displayType !== BANNER_DISPLAY_TYPE.FIXED,
            })}
          >
            {title}
          </Title>
          {videoUrl && !ErrVideo ? (
            <div className="player-wrapper">
              <ReactPlayer
                className="react-player"
                playing
                width="100%"
                height="100%"
                loop
                muted={true}
                controls
                alt={altText}
                url={videoUrl}
                onPlay={() => setErrVideo(false)}
                onError={() => setErrVideo(true)}
                playsinline
              />
            </div>
          ) : (
            <>
              {previewMode ? (
                <div className="video">
                  <img src={IconPlayVideo} />
                </div>
              ) : (
                <NoData minHeight={250} />
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default VideoSection;
