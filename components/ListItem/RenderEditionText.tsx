import { SELL_STATUS } from '@common//constant';
import { useTranslation } from 'react-i18next';
import { formatCommaNumber } from 'utils';

const RenderEditionText = ({ editionOnly, item }: { editionOnly?: boolean; item: any }) => {
  const { t } = useTranslation();
  const { numberOfCopies, edition, sellStatus } = item || {};
  return (
    <>
      {editionOnly
        ? t('common.editionTotalOnly', {
            numberOfCopies: formatCommaNumber(numberOfCopies),
          })
        : t('common.edition', {
            availableCopies: sellStatus !== SELL_STATUS.ON_SALE ? '' : formatCommaNumber(edition), // 1 ?
            numberOfCopies: formatCommaNumber(numberOfCopies),
          })}
    </>
  );
};
export default RenderEditionText;
