import { configureStore } from '@reduxjs/toolkit';
import bookSlice from './slices/bookSlice';

const store:any = configureStore({
  reducer: {
    books: bookSlice,
  },
});
export default store;

