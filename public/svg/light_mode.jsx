import React from 'react';

const Lightmode = ({ ...props }) => {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle className='change-theme__stroke' cx="20" cy="20" r="19" stroke="#252934" strokeWidth="2" />
      <circle cx="20" cy="20" r="5" fill="#98A1B9" />
      <rect x="19" y="8" width="2" height="4" rx="1" fill="#98A1B9" />
      <rect x="19" y="28" width="2" height="4" rx="1" fill="#98A1B9" />
      <rect x="8" y="21" width="2" height="4" rx="1" transform="rotate(-90 8 21)" fill="#98A1B9" />
      <rect x="28" y="21" width="2" height="4" rx="1" transform="rotate(-90 28 21)" fill="#98A1B9" />
      <rect
        x="13.4341"
        y="27.5757"
        width="1.42857"
        height="3.57143"
        rx="0.714286"
        transform="rotate(-135 13.4341 27.5757)"
        fill="#98A1B9"
      />
      <rect
        x="25.0508"
        y="15.9595"
        width="1.42857"
        height="3.57143"
        rx="0.714286"
        transform="rotate(-135 25.0508 15.9595)"
        fill="#98A1B9"
      />
      <rect
        x="27.5762"
        y="26.5659"
        width="1.42857"
        height="3.57143"
        rx="0.714286"
        transform="rotate(135 27.5762 26.5659)"
        fill="#98A1B9"
      />
      <rect
        x="15.9595"
        y="14.9487"
        width="1.42857"
        height="3.57143"
        rx="0.714286"
        transform="rotate(135 15.9595 14.9487)"
        fill="#98A1B9"
      />
    </svg>
  );
};

export default Lightmode;
