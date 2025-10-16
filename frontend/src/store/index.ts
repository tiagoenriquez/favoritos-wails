import { configureStore } from '@reduxjs/toolkit';
import erroReducer from './erroSlice';
import favoritoReducer from './favoritoSlice';
import pageReducer from './pageSlice';

export const store = configureStore({
  reducer: {
    erro: erroReducer,
    favorito: favoritoReducer,
    page: pageReducer,
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
