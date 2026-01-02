import { configureStore } from '@reduxjs/toolkit';
import snackbarReducer from './features/snackbarSlice';

const store = configureStore({
  reducer: {
    snackbar: snackbarReducer,
  },
});

export default store;