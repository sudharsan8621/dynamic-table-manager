import React from 'react';
import { Button } from '@mui/material';
import { FileDownload as FileDownloadIcon } from '@mui/icons-material';
import { saveAs } from 'file-saver';
import Papa from 'papaparse';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

const ExportCSV: React.FC = () => {
  const { filteredUsers } = useSelector((state: RootState) => state.data);
  const { columns } = useSelector((state: RootState) => state.columns);
  
  const handleExport = () => {
    const visibleColumns = columns.filter(col => col.visible);
    const exportData = filteredUsers.map(user => {
      const row: any = {};
      visibleColumns.forEach(col => {
        row[col.field] = user[col.field];
      });
      return row;
    });
    
    const csv = Papa.unparse(exportData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, `users-export-${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <Button
      variant="outlined"
      startIcon={<FileDownloadIcon />}
      onClick={handleExport}
    >
      Export
    </Button>
  );
};

export default ExportCSV;