import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, DataState } from '../types';

const initialState: DataState = {
  users: [
    { id: '1', name: 'John Doe', email: 'john@example.com', age: 30, role: 'Developer', department: 'IT', location: 'New York' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', age: 28, role: 'Designer', department: 'Design', location: 'London' },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', age: 35, role: 'Manager', department: 'Management', location: 'Tokyo' },
    { id: '4', name: 'Alice Brown', email: 'alice@example.com', age: 26, role: 'Developer', department: 'IT', location: 'Berlin' },
    { id: '5', name: 'Charlie Wilson', email: 'charlie@example.com', age: 32, role: 'Analyst', department: 'Finance', location: 'Paris' },
  ],
  filteredUsers: [],
  editingRows: new Set(),
  editedData: {},
  sortConfig: {
    field: null,
    direction: 'asc',
  },
  searchTerm: '',
  pagination: {
    page: 0,
    rowsPerPage: 10,
    total: 0,
  },
};

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload;
      state.filteredUsers = action.payload;
      state.pagination.total = action.payload.length;
    },
    addUser: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
      state.filteredUsers = state.users;
    },
    updateUser: (state, action: PayloadAction<{ id: string; data: Partial<User> }>) => {
      const index = state.users.findIndex(u => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = { ...state.users[index], ...action.payload.data };
        state.filteredUsers = state.users;
      }
    },
    deleteUser: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter(u => u.id !== action.payload);
      state.filteredUsers = state.users;
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      const term = action.payload.toLowerCase();
      
      if (term === '') {
        state.filteredUsers = state.users;
      } else {
        state.filteredUsers = state.users.filter(user =>
          Object.values(user).some(value =>
            String(value).toLowerCase().includes(term)
          )
        );
      }
      state.pagination.total = state.filteredUsers.length;
      state.pagination.page = 0;
    },
    setSortConfig: (state, action: PayloadAction<{ field: string; direction: 'asc' | 'desc' }>) => {
      state.sortConfig = action.payload;
      
      state.filteredUsers.sort((a, b) => {
        const aValue = a[action.payload.field];
        const bValue = b[action.payload.field];
        
        if (aValue === bValue) return 0;
        
        const comparison = aValue > bValue ? 1 : -1;
        return action.payload.direction === 'asc' ? comparison : -comparison;
      });
    },
    setPagination: (state, action: PayloadAction<{ page?: number; rowsPerPage?: number }>) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    startEditingRow: (state, action: PayloadAction<string>) => {
      state.editingRows.add(action.payload);
      const user = state.users.find(u => u.id === action.payload);
      if (user) {
        state.editedData[action.payload] = { ...user };
      }
    },
    stopEditingRow: (state, action: PayloadAction<string>) => {
      state.editingRows.delete(action.payload);
      delete state.editedData[action.payload];
    },
    updateEditedData: (state, action: PayloadAction<{ id: string; field: string; value: any }>) => {
      if (state.editedData[action.payload.id]) {
        state.editedData[action.payload.id][action.payload.field] = action.payload.value;
      }
    },
    saveAllEdits: (state) => {
      Object.entries(state.editedData).forEach(([id, data]) => {
        const index = state.users.findIndex(u => u.id === id);
        if (index !== -1) {
          state.users[index] = data;
        }
      });
      state.editingRows.clear();
      state.editedData = {};
      state.filteredUsers = state.users;
    },
    cancelAllEdits: (state) => {
      state.editingRows.clear();
      state.editedData = {};
    },
    importUsers: (state, action: PayloadAction<User[]>) => {
      const newUsers = action.payload.map((user, index) => ({
        ...user,
        id: user.id || `imported-${Date.now()}-${index}`,
      }));
      state.users = [...state.users, ...newUsers];
      state.filteredUsers = state.users;
      state.pagination.total = state.users.length;
    },
  },
});

export const {
  setUsers,
  addUser,
  updateUser,
  deleteUser,
  setSearchTerm,
  setSortConfig,
  setPagination,
  startEditingRow,
  stopEditingRow,
  updateEditedData,
  saveAllEdits,
  cancelAllEdits,
  importUsers,
} = dataSlice.actions;

export default dataSlice.reducer;