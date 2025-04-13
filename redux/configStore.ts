import { configureStore, combineReducers, getDefaultMiddleware, EnhancedStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';
import createSagaMiddleware from 'redux-saga';
import { createWrapper } from 'next-redux-wrapper';
import { persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER, persistStore } from 'redux-persist';
import rootReducer from './rootReducer';
import rootSaga from './rootSaga';

export let storeGlobal: EnhancedStore | undefined;
let storeType: EnhancedStore;

const persistConfig = {
  key: 'rootUser',
  storage,
  whitelist: ['AuthenSlice', 'DarkModeSlice'], // place to select which state you want to persist
  blacklist: [''],
  timeout: null as any,
};

const persistedReducer = persistReducer(persistConfig, combineReducers(rootReducer));

function makeStore(preloadedState = {}) {
  const isDevEnv = process.env.NEXT_PUBLIC_IS_DEV;
  let store: any;
  const sagaMiddleware = createSagaMiddleware();
  const isClient = typeof window !== 'undefined';
  if (isClient) {
    store = configureStore({
      preloadedState,
      reducer: persistedReducer,
      devTools: !!isDevEnv,
      middleware: [
        ...getDefaultMiddleware({
          thunk: false,
          serializableCheck: {
            ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            ignoredActionPaths: [
              'payload.data',
              'payload.callback',
              'payload.callbackSuccess',
              'payload.callbackError',
              'payload.library',
            ],
          },
        }),
        sagaMiddleware,
      ],
    });
    store.__persistor = persistStore(store);
    (store as any).sagaTask = sagaMiddleware.run(rootSaga);
    storeGlobal = store;
    return store;
  } else {
    const storeServer = configureStore({
      preloadedState,
      reducer: combineReducers(rootReducer),
      middleware: [
        ...getDefaultMiddleware({
          thunk: false,
          serializableCheck: {
            ignoredActionPaths: [
              'payload.callback',
              'payload.callbackSuccess',
              'payload.callbackError',
              'payload.library',
            ],
          },
        }),
        sagaMiddleware,
      ],
    });
    (storeServer as any).sagaTask = sagaMiddleware.run(rootSaga);
    return storeServer;
  }
}

export type AppState = ReturnType<AppStore['getState']>;

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = typeof storeType.dispatch;

export const wrapper = createWrapper(makeStore, { debug: false });
