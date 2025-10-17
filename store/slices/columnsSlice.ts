import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Column, ColumnsState } from '../types';

const defaultColumns: Column[] = [
  { id: '1', label: 'Name', field: 'name', visible: true, sortable: true, editable: true, order: 0 },
  { id: '2', label: 'Email', field: 'email', visible: true, sortable: true, editable: true, order: 1 },
  { id: '3', label: 'Age', field: 'age', visible: true, sortable: true, editable: true, order: 2 },
  { id: '4', label: 'Role', field: 'role', visible: true, sortable: true, editable: true, order: 3 },
  { id: '5', label: 'Department', field: 'department', visible: false, sortable: true, editable: true, order: 4 },
  { id: '6', label: 'Location', field: 'location', visible: false, sortable: true, editable: true, order: 5 },
];

const initialState: ColumnsState = {
  columns: defaultColumns,
  availableFields: ['department', 'location', 'phone', 'salary', 'startDate'],
};

const columnsSlice = createSlice({
  name: 'columns',
  initialState,
  reducers: {
    toggleColumnVisibility: (state, action: PayloadAction<string>) => {
      const column = state.columns.find(c => c.id === action.payload);
      if (column) {
        column.visible = !column.visible;
      }
    },
    addColumn: (state, action: PayloadAction<{ label: string; field: string }>) => {
      const newColumn: Column = {
        id: `custom-${Date.now()}`,
        label: action.payload.label,
        field: action.payload.field,
        visible: true,
        sortable: true,
        editable: true,
        order: state.columns.length,
      };
      state.columns.push(newColumn);
    },
    removeColumn: (state, action: PayloadAction<string>) => {
      state.columns = state.columns.filter(c => c.id !== action.payload);
    },
    reorderColumns: (state, action: PayloadAction<Column[]>) => {
      state.columns = action.payload.map((col, index) => ({
        ...col,
        order: index,
      }));
    },
    setColumns: (state, action: PayloadAction<Column[]>) => {
      state.columns = action.payload;
    },
  },
});

export const {
  toggleColumnVisibility,
  addColumn,
  removeColumn,
  reorderColumns,
  setColumns,
} = columnsSlice.actions;

export default columnsSlice.reducer;