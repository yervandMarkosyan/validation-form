import React from 'react';
import CustomButton from '../components/Button';
import { Box, Typography } from '@mui/material';
import Table from '../components/Table';

const ListPage: React.FC = () => {
  
  return (
    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          mb: 3,
          alignItems: 'center',
        }}
      >
        <Typography variant="h5" fontWeight="bold" >
          Colaboradores
        </Typography>
        <CustomButton to="/form">
          Novo Colaborador
        </CustomButton>
      </Box>
      <Table />
    </Box>
  );
};

export default ListPage;

