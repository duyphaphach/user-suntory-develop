import { FC } from 'react';

const IconUserCircle: FC<any> = ({ className }) => {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 20c5.523 0 10-4.477 10-10S15.523 0 10 0 0 4.477 0 10s4.477 10 10 10zm3-12a3 3 0 11-6 0 3 3 0 016 0zm-9 7a7.489 7.489 0 016-3 7.489 7.489 0 016 3 7.489 7.489 0 01-6 3 7.489 7.489 0 01-6-3z"
        fill="#777E90"
      />
    </svg>
  );
};

export default IconUserCircle;
