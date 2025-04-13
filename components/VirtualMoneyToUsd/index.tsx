import { TEXT_FOR_TOKEN_HAS_NO_PRICE } from '@common//constant';
import NumberFormat from '../NumberFormat';

const VirtualMoneyToUsd = ({
  rateVirtualMoney,
  value,
  fixedDecimalScale,
  className,
}: {
  rateVirtualMoney: any;
  value: any;
  fixedDecimalScale?: boolean;
  className?: any;
}) => {
  return (
    <>
      {!rateVirtualMoney || rateVirtualMoney?.toString() === '0' ? (
        <span className={className}>{TEXT_FOR_TOKEN_HAS_NO_PRICE}</span>
      ) : (
        <NumberFormat
          className={className}
          thousandSeparator
          value={value}
          displayType="text"
          prefix={'~$'}
          isNumericString
          decimalScale={2}
          fixedDecimalScale={fixedDecimalScale}
        />
      )}
    </>
  );
};
export default VirtualMoneyToUsd;
