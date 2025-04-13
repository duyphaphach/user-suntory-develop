import React, { useState, useRef, useEffect } from 'react';
import cx from 'classnames';
import styles from './styles.module.scss';

import PlayIcon from 'public/svg/play.svg';
import VolumeIcon from 'public/svg/volume.svg';
import IconPause from 'public/svg/pause';
import IconMute from 'public/svg/mute';
import FullScreenIcon from 'public/svg/full_screen.svg';
import { BREAKPOINT_MOBILE } from '@common//constant';

const MediaPlayer = ({
  src,
  controllerClassName,
  isVideo,
  videoClassName,
  wrapperClassName,
  autoPlay,
  width,
}: {
  src: any;
  controllerClassName?: any;
  isVideo?: boolean;
  videoClassName?: any;
  wrapperClassName?: any;
  autoPlay?: any;
  width?: any;
}) => {
  // state
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(autoPlay || false);
  const [showController, setShowController] = useState(true);

  // references
  const audioPlayer = useRef<any>(); // reference our audio component
  const progressBar = useRef<any>(); // reference our progress bar
  const animationRef = useRef<any>(); // reference the animation

  const calculateTime = (secs: any) => {
    const minutes = Math.floor(secs / 60);
    const returnedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
    const seconds = Math.floor(secs % 60);
    const returnedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `${returnedMinutes}:${returnedSeconds}`;
  };
  const remainTime = calculateTime(duration - currentTime);
  const playTime = calculateTime(currentTime);

  const togglePlayPause = () => {
    const prevValue = isPlaying;
    setIsPlaying(!prevValue);
    if (!prevValue) {
      audioPlayer.current.play();
      animationRef.current = requestAnimationFrame(whilePlaying);
    } else {
      audioPlayer.current.pause();
      cancelAnimationFrame(animationRef.current);
    }
  };

  const whilePlaying = () => {
    if (progressBar?.current?.value) {
      progressBar.current.value = audioPlayer?.current?.currentTime;
    }

    changePlayerCurrentTime();
    animationRef.current = requestAnimationFrame(whilePlaying);
  };

  const changeRange = () => {
    audioPlayer.current.currentTime = progressBar?.current?.value;
    changePlayerCurrentTime();
  };

  const changePlayerCurrentTime = () => {
    const percentage = (progressBar?.current?.value / duration) * 100;
    progressBar?.current?.style?.setProperty('--seek-before-width', `${percentage}%`);
    setCurrentTime(progressBar?.current?.value);
  };

  const toggleMute = () => {
    setIsMuted((prevVal: boolean) => !prevVal);
  };
  const openFullscreen = () => {
    if (audioPlayer?.current?.requestFullscreen) {
      audioPlayer?.current?.requestFullscreen();
    } else if (audioPlayer?.current?.webkitRequestFullscreen) {
      /* Safari */
      audioPlayer?.current?.webkitRequestFullscreen();
    } else if (audioPlayer?.current?.msRequestFullscreen) {
      /* IE11 */
      audioPlayer?.current?.msRequestFullscreen();
    }
  };
  useEffect(() => {
    const setAudioData = () => {
      const seconds = audioPlayer.current.duration;
      setDuration(seconds);
      progressBar.current.max = seconds;
    };
    audioPlayer?.current?.addEventListener('loadeddata', setAudioData);

    return () => {
      audioPlayer?.current?.removeEventListener('loadeddata', setAudioData);
    };
  }, []);

  useEffect(() => {
    if (autoPlay && duration) {
      // autoplay after load video
      togglePlayPause();
    }
  }, [duration]);

  const handleMouseOver = () => {
    setShowController(true);
  };
  const handleMouseOut = () => {
    isPlaying && setShowController(false);
  };

  return (
    <div className={cx(styles.audioPlayer, wrapperClassName)} onMouseOver={handleMouseOver} onMouseOut={handleMouseOut}>
      {isVideo ? (
        <video
          onClick={togglePlayPause}
          className={cx(styles.video, videoClassName)}
          ref={audioPlayer}
          muted={isMuted}
          preload="metadata"
          controlsList="nodownload"
          loop
          autoPlay={autoPlay}
          playsInline
          width={width < BREAKPOINT_MOBILE && width}
        >
          <source src={src} />
        </video>
      ) : (
        <audio ref={audioPlayer} src={src} muted={isMuted} preload="metadata" loop />
      )}
      <div
        className={cx(
          styles.controller,
          controllerClassName,
          isVideo && !showController && styles.hidden,
          isPlaying ? 'playing' : 'paused',
        )}
      >
        <button type="button" onClick={togglePlayPause} className={cx(styles.playPause, styles.button)}>
          {isPlaying ? <IconPause /> : <img src={PlayIcon} className={styles.play} />}
        </button>
        <div className={styles['progress-wrap']}>
          <input
            type="range"
            className={styles.progressBar}
            defaultValue="0"
            ref={progressBar}
            onChange={changeRange}
          />
        </div>
        <div className={styles.duration}>
          {duration && !isNaN(duration) && duration !== Infinity ? remainTime : playTime}
        </div>
        <button type="button" className={cx(styles.mute, styles.button)} onClick={toggleMute}>
          {isMuted ? <IconMute /> : <img src={VolumeIcon} />}
        </button>
        {isVideo && (
          <button type="button" onClick={openFullscreen} className={cx(styles['full-screen'], styles.button)}>
            <img src={FullScreenIcon} />
          </button>
        )}
      </div>
    </div>
  );
};

export default MediaPlayer;
