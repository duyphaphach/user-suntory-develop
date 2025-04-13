import { all } from 'redux-saga/effects';
import watchTestSaga from 'redux/home/saga';
import watchProfile from 'redux/profile/saga';
import watchDiscoverSaga from 'redux/discover/saga';
import watchAirdropSaga from 'redux/airdrop/saga';
import watchSearchSaga from 'redux/search/saga';
import watchNFT from 'redux/nft/saga';
import watchLayout from 'redux/layout/saga';
import watchConfigSaga from './config/saga';
import watchSaleHistory from 'redux/sale-history/saga';
import watchSite from './site/saga';
import watchCoin from './coin/saga';
import watchPreference from './preference/saga';
import watchMaintainSaga from './maintain/saga';
import watchHomeDataSaga from './home-data/saga';
import watchCollectionSaga from './collection/saga';
import watchActivitySaga from './activity/saga';
import watchBlogSaga from './blog/saga';
import watchBoxSaga from './box/saga';
import watchBurnRedeemSaga from './burn-redeem/saga';

function* rootSaga(): Generator<any> {
  yield all([
    watchTestSaga(),
    watchProfile(),
    watchDiscoverSaga(),
    watchSearchSaga(),
    watchNFT(),
    watchLayout(),
    watchConfigSaga(),
    watchSaleHistory(),
    watchSite(),
    watchCoin(),
    watchPreference(),
    watchMaintainSaga(),
    watchHomeDataSaga(),
    watchCollectionSaga(),
    watchActivitySaga(),
    watchBlogSaga(),
    watchBoxSaga(),
    watchAirdropSaga(),
    watchBurnRedeemSaga(),
  ]);
}

export default rootSaga;
