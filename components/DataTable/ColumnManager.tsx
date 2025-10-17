import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Checkbox,
  TextField,
  Box,
  IconButton,
  Typography,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import { toggleColumnVisibility, addColumn } from '@/store/slices/columnsSlice';
import { closeColumnManager } from '@/store/slices/uiSlice';

const ColumnManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const isOpen = useSelector((state: RootState) => state.ui.isColumnManagerOpen);
  const columns = useSelector((state: RootState) => state.columns.columns);
  
  const [newColumnLabel, setNewColumnLabel] = useState('');
  const [newColumnField, setNewColumnField] = useState('');

  const handleClose = () => {
    dispatch(closeColumnManager());
  };

  const handleToggle = (columnId: string) => {
    dispatch(toggleColumnVisibility(columnId));
  };

  const handleAddColumn = () => {
    if (newColumnLabel && newColumnField) {
      dispatch(addColumn({ label: newColumnLabel, field: newColumnField }));
      setNewColumnLabel('');
      setNewColumnField('');
    }
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        <Typography variant="subtitle2" gutterBottom>
          Visible Columns
        </Typography>
        <List>
          {columns.map((column) => (
            <ListItem key={column.id} dense>
              <ListItemIcon>
                <Checkbox
                  checked={column.visible}
                  onChange={() => handleToggle(column.id)}
                />
              </ListItemIcon>
              <ListItemText primary={column.label} secondary={column.field} />
            </ListItem>
          ))}
        </List>
        
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle2" gutterBottom>
            Add Custom Column
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            <TextField
              label="Label"
              value={newColumnLabel}
              onChange={(e) => setNewColumnLabel(e.target.value)}
              size="small"
            />
            <TextField
              label="Field"
              value={newColumnField}
              onChange={(e) => setNewColumnField(e.target.value)}
              size="small"
            />
            <IconButton onClick={handleAddColumn} color="primary">
              <AddIcon />
            </IconButton>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ColumnManager;