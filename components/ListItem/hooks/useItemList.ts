import { AIRDROP_EVENT_KEY, AIRDROP_EVENT_STATUS } from '@common//constant/airdrop';
import { useAppSelector } from '@common//customHook/store';
import { EVENT_STATUS_ENUM, EVENT_STATUS_KEY, ListItemType } from '..';
import { AppState } from 'redux/configStore';
import orderBy from 'lodash/orderBy';

const useItemList = ({
  eventSelector,
  eventModifyAction,
  itemType,
  item,
}: {
  eventSelector: {
    comingSoon: (state: AppState) => any;
    live: (state: AppState) => any;
    ended: (state: AppState) => any;
  };
  eventModifyAction: any;
  itemType: ListItemType | undefined;
  item: any;
}) => {
  const { eventStatus, _id } = item || {};
  const { comingSoon, live, ended } = eventSelector || {};

  const { total: totalComingSoon, data: dataComingSoon } = useAppSelector(comingSoon);
  const { total: totalLive, data: dataLive } = useAppSelector(live);
  const { total: totalEnded, data: dataEnded } = useAppSelector(ended);

  const eventStatusEnum = (itemType ? EVENT_STATUS_ENUM[itemType] : AIRDROP_EVENT_STATUS) || AIRDROP_EVENT_STATUS;
  const eventStatusKey = (itemType ? EVENT_STATUS_KEY[itemType] : AIRDROP_EVENT_KEY) || AIRDROP_EVENT_KEY;

  const removeFromList = (data: any, key: any, total: any) => {
    const filterList = (data || []).filter((it: any) => it._id !== _id);

    eventModifyAction({
      key,
      val: {
        total: total - 1,
        data: filterList,
      },
    });
  };

  const addToList = (data: any, key: any, eventStatus: any, total: any) => {
    const newData = [{ ...item, eventStatus }, ...data];
    const isLive = eventStatus === eventStatusEnum.LIVE;

    let renderList;

    if (isLive) {
      const unlimitedTimeList = newData.filter((it: any) => !it.endDate);
      const limitedTimeList = newData.filter((it: any) => !!it.endDate);
      const sortedLimitedTime = orderBy(limitedTimeList, 'endDate', 'asc');
      renderList = [...sortedLimitedTime, ...unlimitedTimeList];
    }

    eventModifyAction({
      key,
      val: {
        total: total + 1,
        data: isLive ? renderList : newData,
      },
    });
  };

  const updateStoreEventStatus = () => {
    if (eventStatus === eventStatusEnum.COMING_SOON) {
      removeFromList(dataComingSoon, eventStatusKey.COMING_SOON, totalComingSoon);
      addToList(dataLive, eventStatusKey.LIVE, eventStatusEnum.LIVE, totalLive);
    }

    if (eventStatus === eventStatusEnum.LIVE) {
      removeFromList(dataLive, eventStatusKey.LIVE, totalComingSoon);
      addToList(dataEnded, eventStatusKey.ENDED, eventStatusEnum.ENDED, totalEnded);
    }
  };

  return {
    totalComingSoon,
    dataComingSoon,
    totalLive,
    dataLive,
    totalEnded,
    dataEnded,
    eventStatusEnum,

    updateStoreEventStatus,
  };
};

export default useItemList;
