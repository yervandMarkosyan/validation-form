import React from 'react';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

const CustomButton = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link to={to} style={{ textDecoration: 'none' }}>
    <Button
      variant="contained"
      sx={{
        borderRadius: 3,
        py: 2,
        backgroundColor: 'green',
        fontSize: '1.1rem',
        fontWeight: 'bold',
        textTransform: 'none',
      }}
    >
      {children}
    </Button>
  </Link>
);

export default CustomButton;