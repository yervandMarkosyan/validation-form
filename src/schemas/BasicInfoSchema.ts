import { z } from 'zod';

export const basicInfoSchema = z.object({
  title: z.string().min(1, 'Título é obrigatório'),
  email: z.email('Email inválido'),
  isActive: z.boolean(),
});

export type BasicInfoFormData = z.infer<typeof basicInfoSchema>;