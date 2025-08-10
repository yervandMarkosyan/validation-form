import { z } from 'zod';

export const professionalInfoSchema = z.object({
  department: z.string().min(1, 'Departamento é obrigatório'),
});

export type ProfessionalInfoSchema = z.infer<typeof professionalInfoSchema>;