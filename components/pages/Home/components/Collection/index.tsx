import { FC, useEffect, useState } from 'react';
import { Typography } from 'antd';
import { useTranslation } from 'next-i18next';
import cx from 'classnames';

import ListItemComponent from '@components//Base/ListItemCollection';
import NoData from '@components//NoData';
import { useAppSelector } from '@common//customHook/store';
import { selectPreviewMode } from 'redux/preview/selector';
import { useItemListData } from './useItemListData';
import { DEFAULT_ROWS_CONDITION, PRODUCT_DISPLAY_TYPE, PRODUCT_STATUS } from '@common//constant/themeSetting';
import { useItemDisplay, useSectionBgColor, useSettingHeader } from '@common//customHook/theme';
import Button from '@components//Base/Button';
import { defaultButton } from '@common//constant/buttonConfig';
import { SELL_STATUS } from '@common//constant';

const { Title } = Typography;

type CollectionProps = {
  sectionId: string;
  browserAll?: any;
  status?: number;
  sectionConfig: any;
  layoutConfig: any;
};

const CollectionComponent: FC<CollectionProps> = ({ sectionId, browserAll, status, sectionConfig, layoutConfig }) => {
  const { t } = useTranslation('common');

  const [dataRender, setDataRender] = useState<any>([]);

  const previewMode = useAppSelector(selectPreviewMode);

  const { itemList, getItem, setItemList } = useItemListData();
  const { displayType, rowsRenderCondition, setRowsRenderCondition, getParams } = useItemDisplay(sectionConfig);
  const { title, isAlignMiddle } = useSettingHeader(layoutConfig);
  const bgColor = useSectionBgColor(sectionConfig?.styles);

  const getDefaultData = (condition: any) => {
    const { rows, perRows } = condition || DEFAULT_ROWS_CONDITION;

    return new Array(rows * perRows).fill({
      availableOfCopies: '',
      imageUrl: '',
      name: t('common.item_name'),
      numberOfCopies: 0,
      sellOrder: {
        price: 0,
        currencyName: 'N1',
        usdPrices: 0,
      },
      status: SELL_STATUS.ON_SALE,
      sellStatus: SELL_STATUS.ON_SALE,
    });
  };

  useEffect(() => {
    const { sortField, sortType, sortVal, condition } = sectionConfig || {};
    const status = PRODUCT_STATUS[sortVal];
    const sortOrder = { sortField, sortType, sortVal };

    if (condition && Object.keys(condition).length) {
      setRowsRenderCondition(condition);
    }

    const newArrivalParamSearch = getParams(
      {
        ...sortOrder,
        status,
      },
      condition,
    );

    if (sortOrder && Object.values(sortOrder).length) {
      if (!previewMode) {
        if (!sortVal) {
          return;
        }
        getItem(newArrivalParamSearch);
      }
    }

    if (previewMode) {
      if (sortOrder && Object.values(sortOrder).length && sortVal) {
        getItem(newArrivalParamSearch);
      } else {
        setItemList(getDefaultData(condition));
      }
    }
  }, [previewMode, sectionConfig]);

  useEffect(() => {
    setDataRender(itemList);
  }, [itemList]);

  return (
    <section
      id={sectionId}
      className={cx('collection_container ', {
        'pb-0': displayType === PRODUCT_DISPLAY_TYPE.SLIDER,
      })}
      style={{ backgroundColor: bgColor }}
    >
      <div className="container">
        <div className="collection__header">
          <Title
            level={3}
            className={cx('title', {
              'align-center w-100': isAlignMiddle,
            })}
          >
            {title}
          </Title>
          {!isAlignMiddle && (
            <button className="browse-all__button" onClick={browserAll(status)}>
              {t('common.browser_all')}
            </button>
          )}
        </div>
        {dataRender.length ? (
          <div className="container container-small">
            <ListItemComponent
              rowsRenderCondition={rowsRenderCondition}
              displayType={displayType}
              data={rowsRenderCondition}
              list={dataRender}
              sectionId={sectionId}
            />
            {isAlignMiddle && (
              <Button
                className={cx('browse-all', {
                  grid: displayType === PRODUCT_DISPLAY_TYPE.GRID,
                })}
                handleOnClick={browserAll(status)}
                data={defaultButton}
              >
                {t('common.browser_all')}
              </Button>
            )}
          </div>
        ) : (
          <NoData />
        )}
      </div>
    </section>
  );
};

export default CollectionComponent;
