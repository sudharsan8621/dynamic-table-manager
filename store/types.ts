export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  role: string;
  department?: string;
  location?: string;
  [key: string]: any;
}

export interface Column {
  id: string;
  label: string;
  field: string;
  visible: boolean;
  sortable: boolean;
  editable: boolean;
  order: number;
}

export interface DataState {
  users: User[];
  filteredUsers: User[];
  editingRows: Set<string>;
  editedData: { [key: string]: User };
  sortConfig: {
    field: string | null;
    direction: 'asc' | 'desc';
  };
  searchTerm: string;
  pagination: {
    page: number;
    rowsPerPage: number;
    total: number;
  };
}

export interface UIState {
  theme: 'light' | 'dark';
  isColumnManagerOpen: boolean;
  isImportDialogOpen: boolean;
}

export interface ColumnsState {
  columns: Column[];
  availableFields: string[];
}