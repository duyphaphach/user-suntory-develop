import WertWidget from '@wert-io/widget-initializer';
import { useAppSelector } from '@common//customHook/store';
import { selectIsDarkmode } from '@components//Header/selector';
import { getWertWidgetData } from 'utils/fiat';
import { useTranslation } from 'next-i18next';

const FiatPaymentByWert = ({ data }: { data: any }) => {
  const { t } = useTranslation('common');
  const isDarkMode = useAppSelector(selectIsDarkmode);
  const widgetData = getWertWidgetData(isDarkMode, data);
  const wertWidget = new WertWidget(widgetData);
  const iframeSrc = wertWidget.getEmbedUrl();

  return (
    <>
      <div className="approve__title">{t('fiat.wertPayment')}</div>
      <iframe allow="camera; microphone" src={iframeSrc} className="wert-fiat-payment" />
    </>
  );
};

export default FiatPaymentByWert;
