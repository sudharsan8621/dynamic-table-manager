import React from 'react';
import {
  Box,
  TextField,
  Button,
  Toolbar,
  Typography,
  InputAdornment,
} from '@mui/material';
import {
  Search as SearchIcon,
  ViewColumn as ViewColumnIcon,
  FileUpload as FileUploadIcon,
  FileDownload as FileDownloadIcon,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import { setSearchTerm } from '@/store/slices/dataSlice';
import { openColumnManager, openImportDialog } from '@/store/slices/uiSlice';
import ExportCSV from '../ImportExport/ExportCSV';

const TableToolbar: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const searchTerm = useSelector((state: RootState) => state.data.searchTerm);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchTerm(event.target.value));
  };

  return (
    <Toolbar sx={{ pl: { sm: 2 }, pr: { xs: 1, sm: 1 } }}>
      <Typography sx={{ flex: '1 1 100%' }} variant="h6" component="div">
        User Management
      </Typography>
      
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          placeholder="Search..."
          value={searchTerm}
          onChange={handleSearchChange}
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        
        <Button
          variant="outlined"
          startIcon={<ViewColumnIcon />}
          onClick={() => dispatch(openColumnManager())}
        >
          Columns
        </Button>
        
        <Button
          variant="outlined"
          startIcon={<FileUploadIcon />}
          onClick={() => dispatch(openImportDialog())}
        >
          Import
        </Button>
        
        <ExportCSV />
      </Box>
    </Toolbar>
  );
};

export default TableToolbar;