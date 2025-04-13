import SignRequest from 'public/images/sign_request_icon.png';

const SignRequestIcon = () => (
  <div>
    <img src={SignRequest} alt="" />
    <svg width="118" height="85" viewBox="0 0 118 85" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="69.75"
        y="12.75"
        width="47.5"
        height="61.5"
        rx="5.25"
        fill="#1E2025"
        stroke="#5CF85D"
        strokeWidth="1.5"
        className="stroke"
      />
      <rect x="73" y="18" width="41" height="30" rx="2" fill="#2D3C2D" className="rect" />
      <rect x="73" y="51" width="19" height="7" rx="3.5" fill="#2D3C2D" className="rect" />
      <rect x="73" y="61" width="32" height="7" rx="3.5" fill="#2D3C2D" className="rect" />
      <rect
        x="0.75"
        y="12.75"
        width="47.5"
        height="61.5"
        rx="5.25"
        fill="#1E2025"
        stroke="#5CF85D"
        strokeWidth="1.5"
        className="stroke"
      />
      <rect x="4" y="18" width="41" height="30" rx="2" fill="#2D3C2D" className="rect" />
      <rect x="4" y="51" width="19" height="7" rx="3.5" fill="#2D3C2D" className="rect" />
      <rect x="4" y="61" width="32" height="7" rx="3.5" fill="#2D3C2D" className="rect" />
      <g filter="url(#filter0_d_725_13599)" className="g">
        <rect x="30" y="4" width="59" height="77" rx="8" fill="#1E2025" />
      </g>
      <rect x="34" y="8" width="51" height="70.3227" rx="5" />
      <defs>
        <filter
          id="filter0_d_725_13599"
          x="26"
          y="0"
          width="67"
          height="85"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="2" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_725_13599" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_725_13599" result="shape" />
        </filter>
      </defs>
    </svg>
  </div>
);

export default SignRequestIcon;
