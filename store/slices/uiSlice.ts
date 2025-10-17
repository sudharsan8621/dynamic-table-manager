import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UIState } from '../types';

const initialState: UIState = {
  theme: 'light',
  isColumnManagerOpen: false,
  isImportDialogOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    openColumnManager: (state) => {
      state.isColumnManagerOpen = true;
    },
    closeColumnManager: (state) => {
      state.isColumnManagerOpen = false;
    },
    openImportDialog: (state) => {
      state.isImportDialogOpen = true;
    },
    closeImportDialog: (state) => {
      state.isImportDialogOpen = false;
    },
  },
});

export const {
  toggleTheme,
  setTheme,
  openColumnManager,
  closeColumnManager,
  openImportDialog,
  closeImportDialog,
} = uiSlice.actions;

export default uiSlice.reducer;