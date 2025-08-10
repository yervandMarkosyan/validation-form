import React from 'react';
import BreadCrumbs from './BreadCrumbs';
import { LinearProgress, Box, Typography } from '@mui/material';

interface ProgressBarProps {
    value: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value }) => {


  return (
    <Box>
      <BreadCrumbs />
      <Box sx={{ mr: 4, px: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box sx={{ flexGrow: 1 }}>
            <LinearProgress variant="determinate"
              value={value}
              color="success"
              sx={{
                height: 4,
                borderRadius: 4,
              }}
            />
          </Box>
          <Typography
            variant="caption"
            sx={{ color: 'text.secondary', minWidth: 30, textAlign: 'right' }}>
            {`${value}%`}
          </Typography>
        </Box>
      </Box>
      

    </Box>
  );
};
export default ProgressBar;