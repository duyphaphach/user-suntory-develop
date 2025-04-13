import { FC } from 'react';
import EyeIcon from 'public/svg/eye';

type ViewsProps = {
  views: number;
};

const Views: FC<ViewsProps> = ({ views }) => {
  return (
    <>
      <div className="social-group__views-group center-flex-item">
        <EyeIcon />
        <div className="views-number">{views}</div>
      </div>
    </>
  );
};

export default Views;
