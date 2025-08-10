
import { FormControl, InputLabel, Select, MenuItem, FormHelperText, Typography, Box } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';

interface Option {
    value: string;
    label: string;
}

const options: Option[] = [
    { value: 'Design', label: 'Design' },
    { value: 'TI', label: 'TI' },
    { value: 'Marketing', label: 'Marketing' },
    { value: 'Produto', label: 'Produto' },
];

const ProfessionalTab: React.FC = () => {
    const { control, formState: { errors } } = useFormContext();

    return (
        <Box>
            <Typography variant="h5" fontWeight="bold" sx={{ color: 'gray', display: 'flex', justifyContent: 'left' }}>
                Informações Profissionais
            </Typography>
            <Box sx={{ mt: 3, mb: 3, }}>
                <FormControl fullWidth >
                    <InputLabel id="dropdown-label" color="success">Selecione um departamento</InputLabel>
                    <Controller
                        name="department"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <Select
                                {...field}
                                labelId="dropdown-label"
                                id="dropdown"
                                label="Selecione um departamento"
                                color="success"
                                sx={{ borderRadius: 2 }}
                            >
                                {options.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </Select>
                        )}
                    />
                    {errors.department && <FormHelperText style={{ color: 'red' }}>{errors.department.message?.toString()}</FormHelperText>}
                </FormControl>
            </Box>
        </Box>
    );
};

export default ProfessionalTab;