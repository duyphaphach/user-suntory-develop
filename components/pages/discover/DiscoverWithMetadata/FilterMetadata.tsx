import { Formik } from 'formik';

import FormFilterMetadata from './FormFilterMetadata';
import { getIdFromVal } from 'utils/filterMetadata';
import { useTranslation } from 'react-i18next';
import RefreshIcon from 'public/svg/refresh';

const FilterMetadata = ({
  searchParam,
  onSearch,
  formikRef,
  isCardanoChain,
  optionStatusCardano,
  optionStatus,
  optionsSellingMethod,
  optionSaleMethod,
  listCollection,
  listMetadata,
  onClearData,
}: any) => {
  const { t } = useTranslation('common');
  const listMetadataShow = listMetadata.map((item: any) => ({
    ...item,
    name: item.trait_type,
    values: item.values.map((valueItem: any) => ({
      ...valueItem,
      name: valueItem.value,
      value: getIdFromVal(item.trait_type, item.display_type, valueItem.value),
    })),
  }));

  return (
    <div className="filter-metadata__container">
      <div className="filter-metadata">
        <Formik initialValues={searchParam} onSubmit={onSearch} enableReinitialize innerRef={formikRef}>
          {({ values }) => (
            <FormFilterMetadata
              values={values}
              isCardanoChain={isCardanoChain}
              optionStatusCardano={optionStatusCardano}
              optionStatus={optionStatus}
              optionsSellingMethod={optionsSellingMethod}
              optionSaleMethod={optionSaleMethod}
              listCollection={listCollection}
              listMetadata={listMetadataShow}
              onSearch={onSearch}
            />
          )}
        </Formik>
      </div>
      <div className="filter-metadata__reset__container">
        <div onClick={onClearData} className="discover__filter filter-metadata__reset">
          <RefreshIcon className="filter-metadata__reset__icon" />
          {t('discover.form_btnClear')}
        </div>
      </div>
    </div>
  );
};

export default FilterMetadata;
