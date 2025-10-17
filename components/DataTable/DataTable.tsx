import React, { useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Paper,
  IconButton,
  Box,
  Tooltip,
  Chip,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import {
  deleteUser,
  setSortConfig,
  setPagination,
  startEditingRow,
  stopEditingRow,
  updateEditedData,
  saveAllEdits,
  cancelAllEdits,
} from '@/store/slices/dataSlice';
import EditableCell from './EditableCell';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable';
import { reorderColumns } from '@/store/slices/columnsSlice';

const DataTable: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { filteredUsers, sortConfig, pagination, editingRows, editedData } = useSelector(
    (state: RootState) => state.data
  );
  const { columns } = useSelector((state: RootState) => state.columns);
  
  const visibleColumns = useMemo(
    () => columns.filter(col => col.visible).sort((a, b) => a.order - b.order),
    [columns]
  );

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleSort = (field: string) => {
    const direction = sortConfig.field === field && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    dispatch(setSortConfig({ field, direction }));
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    dispatch(setPagination({ page: newPage }));
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setPagination({ rowsPerPage: parseInt(event.target.value, 10), page: 0 }));
  };

  const handleDeleteUser = (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      dispatch(deleteUser(id));
    }
  };

  const handleEditRow = (id: string) => {
    dispatch(startEditingRow(id));
  };

  const handleCancelEdit = (id: string) => {
    dispatch(stopEditingRow(id));
  };

  const handleCellEdit = (id: string, field: string, value: any) => {
    dispatch(updateEditedData({ id, field, value }));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = visibleColumns.findIndex((col) => col.id === active.id);
      const newIndex = visibleColumns.findIndex((col) => col.id === over?.id);
      
      const newColumns = arrayMove(visibleColumns, oldIndex, newIndex);
      dispatch(reorderColumns(newColumns));
    }
  };

  const paginatedUsers = useMemo(() => {
    const start = pagination.page * pagination.rowsPerPage;
    const end = start + pagination.rowsPerPage;
    return filteredUsers.slice(start, end);
  }, [filteredUsers, pagination]);

  const isEditing = editingRows.size > 0;

  return (
    <Box>
      {isEditing && (
        <Box sx={{ mb: 2, display: 'flex', gap: 1 }}>
          <Chip
            label={`Editing ${editingRows.size} row(s)`}
            color="primary"
            variant="outlined"
          />
          <IconButton
            color="primary"
            onClick={() => dispatch(saveAllEdits())}
            size="small"
          >
            <SaveIcon />
          </IconButton>
          <IconButton
            color="secondary"
            onClick={() => dispatch(cancelAllEdits())}
            size="small"
          >
            <CancelIcon />
          </IconButton>
        </Box>
      )}
      
      <TableContainer component={Paper}>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <Table sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow>
                <SortableContext
                  items={visibleColumns.map(col => col.id)}
                  strategy={horizontalListSortingStrategy}
                >
                  {visibleColumns.map((column) => (
                    <TableCell key={column.id}>
                      {column.sortable ? (
                        <TableSortLabel
                          active={sortConfig.field === column.field}
                          direction={sortConfig.field === column.field ? sortConfig.direction : 'asc'}
                          onClick={() => handleSort(column.field)}
                        >
                          {column.label}
                        </TableSortLabel>
                      ) : (
                        column.label
                      )}
                    </TableCell>
                  ))}
                </SortableContext>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedUsers.map((user) => {
                const isRowEditing = editingRows.has(user.id);
                const rowData = isRowEditing ? editedData[user.id] : user;
                
                return (
                  <TableRow key={user.id} hover>
                    {visibleColumns.map((column) => (
                      <TableCell key={column.id}>
                        {isRowEditing && column.editable ? (
                          <EditableCell
                            value={rowData[column.field]}
                            field={column.field}
                            onChange={(value) => handleCellEdit(user.id, column.field, value)}
                          />
                        ) : (
                          rowData[column.field]
                        )}
                      </TableCell>
                    ))}
                    <TableCell align="right">
                      {isRowEditing ? (
                        <>
                          <Tooltip title="Cancel">
                            <IconButton
                              size="small"
                              onClick={() => handleCancelEdit(user.id)}
                            >
                              <CancelIcon />
                            </IconButton>
                          </Tooltip>
                        </>
                      ) : (
                        <>
                          <Tooltip title="Edit">
                            <IconButton
                              size="small"
                              onClick={() => handleEditRow(user.id)}
                            >
                              <EditIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton
                              size="small"
                              onClick={() => handleDeleteUser(user.id)}
                              color="error"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Tooltip>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </DndContext>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredUsers.length}
          rowsPerPage={pagination.rowsPerPage}
          page={pagination.page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>
    </Box>
  );
};

export default DataTable;