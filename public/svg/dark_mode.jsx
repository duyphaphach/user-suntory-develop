import React from 'react';

const Darkmode = ({ ...props }) => {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle className='change-theme__stroke' cx="20" cy="20" r="19" stroke="#E6E8EC" strokeWidth="2" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M30.9521 20.9859C29.3932 22.8018 27.0809 23.9521 24.5 23.9521C19.8056 23.9521 16 20.1465 16 15.4521C16 12.8711 17.1503 10.5589 18.9661 9C13.3758 9.52111 9 14.2256 9 19.9521C9 26.0272 13.9249 30.9521 20 30.9521C25.7265 30.9521 30.4309 26.5762 30.9521 20.9859Z"
        fill="#777E90"
      />
    </svg>
  );
};

export default Darkmode;
