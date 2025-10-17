'use client';

import React from 'react';
import { Container, AppBar, Toolbar, Typography, Box } from '@mui/material';
import DataTable from '@/components/DataTable/DataTable';
import TableToolbar from '@/components/DataTable/TableToolbar';
import ColumnManager from '@/components/DataTable/ColumnManager';
import ImportCSV from '@/components/ImportExport/ImportCSV';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Dynamic Data Table Manager
          </Typography>
          <ThemeToggle />
        </Toolbar>
      </AppBar>
      
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ width: '100%' }}>
          <TableToolbar />
          <DataTable />
        </Box>
      </Container>
      
      <ColumnManager />
      <ImportCSV />
    </>
  );
}