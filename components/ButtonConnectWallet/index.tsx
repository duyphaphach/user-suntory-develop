import { FC } from 'react';
import { Button } from 'antd';
import { debounceSubmit } from 'utils';

const ButtonConnectWallet: FC<{
  className?: string;
  children?: any;
  onSubmit?: any;
  networkError?: (status: boolean) => void;
}> = ({ className, children, onSubmit, networkError }) => {
  const handleSubmit = debounceSubmit(onSubmit);

  return (
    <Button onClick={handleSubmit} className={className}>
      {children}
    </Button>
  );
};

export default ButtonConnectWallet;
