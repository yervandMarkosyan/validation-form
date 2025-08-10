import { useState } from 'react';
import { Stepper, Step, StepLabel, Button, Box, Grid } from '@mui/material';
import BasicTab from './BasicTab';
import ProgressBar from '../components/ProgressBar';
import ProfessionalTab from './ProfessionalTab';
import { useForm, FormProvider } from 'react-hook-form';
import { basicInfoSchema } from '../schemas/BasicInfoSchema';
import { professionalInfoSchema } from '../schemas/ProfessionalInfoSchema';
import { database } from '../firebase';
import { ref, push } from 'firebase/database';
import { z } from 'zod';


const steps = ['Infos Básicos', 'Infos Profissionais'];


const FormComponent: React.FC = () => {

  const methods = useForm({
    defaultValues: {
      title: '',
      email: '',
      isActive: true,
      department: '',
    },
  });


  const onSubmit = async (data: any) => {
    try {
      const formRef = ref(database, 'forms');
      await push(formRef, data);
      console.log('Form data saved to Firebase:', data);
    } catch (error) {
      console.error('Error saving form data:', error);
    }
  };

  const [activeStep, setActiveStep] = useState(0);


  const handleNext = async () => {
    methods.clearErrors();
    const data = methods.getValues();

    const validateStep = (schema: z.ZodTypeAny) => {
      const result = schema.safeParse(data);
      if (!result.success) {
        const tree = z.treeifyError(result.error);

        // Only proceed if the schema is an object and has properties
        if ('properties' in tree && tree.properties) {
          Object.entries(tree.properties).forEach(([key, value]) => {
            if ('errors' in value && value.errors.length > 0) {
              methods.setError(key as keyof typeof data, {
                message: value.errors[0],
              });
            }
          });
        }

        return false;
      }
      return true;
    };

    if (activeStep === 0) {
      const isValid = validateStep(basicInfoSchema);
      if (!isValid) return;

      setActiveStep((prev) => prev + 1);
    } else if (activeStep === 1) {
      const isValid = validateStep(professionalInfoSchema);
      if (!isValid) return;

      await onSubmit(data);
      methods.reset();
      window.location.href = '/list';
    }
  };


  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  return (
    <Box sx={{ position: 'relative' }}>
      <ProgressBar value={(activeStep / steps.length) * 100} />

      <Box sx={{ p: 3 }}>

        <Grid container spacing={6} >
          <Grid>
            <Stepper activeStep={activeStep} orientation="vertical">
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel
                    sx={{
                      '& .MuiStepIcon-root.Mui-active': { color: 'green' },
                      '& .MuiStepIcon-root.Mui-completed': { color: 'green' }
                    }}>
                    {label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Grid>
          <Grid size={9.5} >
            <FormProvider {...methods}>
              {activeStep === 0 && <BasicTab />}
              {activeStep === 1 && <ProfessionalTab />}
            </FormProvider>
          </Grid>
        </Grid>
      </Box>
      <Box sx={{ position: 'relative' }}>

        <Box sx={{
          bottom: 5,
          position: 'fixed',
          left: 260,
          right: 15,
          px: 3,
          py: 2,
          display: 'flex',
          justifyContent: 'space-between',

        }}>

          <Button disabled={activeStep === 0} onClick={handleBack} sx={{ color: 'black', textTransform: 'none' }}>
            Voltar
          </Button>
          <Button
            variant="contained"
            onClick={handleNext}
            sx={{
              borderRadius: 3,
              py: 2,
              backgroundColor: 'green',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              textTransform: 'none',
              mr: 2,
            }}>
            {activeStep === steps.length - 1 ? 'Concluir' : 'Próximo'}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default FormComponent;