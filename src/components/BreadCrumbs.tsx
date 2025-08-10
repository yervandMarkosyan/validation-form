import { Breadcrumbs, Typography, Box, Link } from '@mui/material';

const BreadCrumbs: React.FC = () => (
  <Box sx={{ px: 3, py: 3 }}>
    <Breadcrumbs separator="·" aria-label="breadcrumb" sx={{ mb: 2 }}>
      <Link color="text.primary" underline="hover" href="/list">Colaboradores</Link>
      <Typography color="inherit">
        Cadastrar Colaborador
      </Typography>
    </Breadcrumbs>

  </Box>
);
export default BreadCrumbs;