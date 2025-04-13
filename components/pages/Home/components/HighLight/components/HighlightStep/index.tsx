import { FC, useState } from 'react';
import cx from 'classnames';
import ListItem from '@components//Base/ListItem';

type HighlightDisplayStepProps = { itemList: any; customRender?: any };

const ITEM_LAYER = {
  [1]: 'second-layer',
  [2]: 'third-layer',
  [3]: 'fourth-layer',
  [4]: 'fifth-layer',
};

type ItemLayerType = 1 | 2 | 3 | 4;

const HighlightDisplayStep: FC<HighlightDisplayStepProps> = ({ customRender, itemList }) => {
  const [currentHover, setCurrentHover] = useState(1);
  const item_width = itemList?.length === 2 ? 75 : 45; // %

  const onMouseOverItem = (index: number) => {
    setCurrentHover(index);
  };

  const onMouseLeaveItem = () => {
    setCurrentHover(1);
  };

  const renderCardItem = (item: any, index: number) => {
    const itemOrder = index + 1;
    const itemQuantity = itemList?.length;
    const itemPosition = ((100 - item_width) / (itemQuantity - 1)) * index;
    const itemLayer = Math.abs(currentHover - itemOrder);
    return (
      <div
        onMouseOver={() => onMouseOverItem(itemOrder)}
        onMouseLeave={onMouseLeaveItem}
        style={{ left: `${itemPosition}%` }}
        className={cx(`step-layout__item item-${itemOrder}`, ITEM_LAYER[itemLayer as ItemLayerType], {
          'current-hover': currentHover === itemOrder,
          'step-layout__only-item': itemList?.length === 1,
          'step-layout__one-of-2-items': itemList?.length === 2,
          'step-layout__one-of-items': itemList?.length > 2,
        })}
      >
        <div className="step-layer-tranform ">
          {customRender ? customRender({ index, item }) : <ListItem key={index} item={item} isHighlight />}
        </div>
      </div>
    );
  };

  return (
    <div className="step-layout">
      {itemList?.map((item: any, index: number) => {
        return (
          <div className="step-layout__flex-item" key={`${item?._id}-${index}`}>
            {renderCardItem(item, index)}
          </div>
        );
      })}
    </div>
  );
};

export default HighlightDisplayStep;
