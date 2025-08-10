import React from 'react';
import { Box, Typography, TextField, Stack, Switch } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useFormContext } from 'react-hook-form';


const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 28,
  height: 16,
  padding: 0,
  display: 'flex',
  '&:active': {
    '& .MuiSwitch-thumb': {
      width: 15,
    },
    '& .MuiSwitch-switchBase.Mui-checked': {
      transform: 'translateX(9px)',
    },
  },
  '& .MuiSwitch-switchBase': {
    padding: 2,
    '&.Mui-checked': {
      transform: 'translateX(12px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: 'green',
        ...theme.applyStyles('dark', {
          backgroundColor: 'green',
        }),
      },
    },
  },
  '& .MuiSwitch-thumb': {
    boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
    width: 12,
    height: 12,
    borderRadius: 6,
    transition: theme.transitions.create(['width'], {
      duration: 200,
    }),
  },
  '& .MuiSwitch-track': {
    borderRadius: 16 / 2,
    opacity: 1,
    backgroundColor: 'rgba(0,0,0,.25)',
    boxSizing: 'border-box',
    ...theme.applyStyles('dark', {
      backgroundColor: 'rgba(255,255,255,.35)',
    }),
  },
}));

const BasicTab: React.FC = () => {
  const {
    register,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext();


  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" sx={{ color: 'gray', display: 'flex', justifyContent: 'left' }}>
        Informações Básicos
      </Typography>
      <Box sx={{ mt: 3, mb: 3, }}>

        <TextField
          id="outlined-required"
          label="Titulo"
          {...register('title')}
          error={!!errors.title}
          helperText={errors.title?.message as string}
          defaultValue="João da Silva"
          color="success"
          sx={{
            minWidth: "100%",
            borderRadius: 2,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              '&.Mui-focused fieldset': {
                borderColor: 'success.main',
              },
            },
            '& .MuiInputLabel-root.Mui-focused': {
              color: 'success.main',
            },
          }}

        />


      </Box>

      <Box sx={{ mt: 3, mb: 3, }}>
        <TextField
          id="outlined-required"
          label="E-mail"
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message as string}
          defaultValue="e.g. john@gmail.com"
          color="success"
          sx={{
            minWidth: "100%",
            borderRadius: 2,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              '&.Mui-focused fieldset': {
                borderColor: 'success.main',
              },
            },
            '& .MuiInputLabel-root.Mui-focused': {
              color: 'success.main',
            },
          }}
        />

      </Box>
      <Stack direction="row" spacing={1} sx={{ mt: 3, alignItems: 'center' }}>
        <AntSwitch
          aria-label="Ativar ao criar"
          checked={watch('isActive')}
          onChange={(e) => {
            setValue('isActive', e.target.checked);
          }}
        />
        <Typography>Ativar ao criar</Typography>
      </Stack>
    </Box >
  );
};
export default BasicTab;