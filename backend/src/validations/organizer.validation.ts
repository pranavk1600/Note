import { z } from 'zod';

// Zod v4 uses 'error' instead of 'required_error' / 'invalid_type_error'
export const organizerRegistrationSchema = z.object({
  mainName: z
    .string({ error: 'Organizer name is required' })
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must not exceed 100 characters')
    .trim(),

  mainPhone: z
    .string({ error: 'Mobile number is required' })
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),

  pin: z
    .string({ error: 'PIN is required' })
    .regex(/^\d{4}$/, 'PIN must be exactly 4 digits'),

  confirmPin: z
    .string({ error: 'Confirm PIN is required' })
    .regex(/^\d{4}$/, 'PIN must be exactly 4 digits'),

  village: z
    .string({ error: 'Village is required' })
    .min(2, 'Village must be at least 2 characters')
    .max(100, 'Village must not exceed 100 characters')
    .trim(),

  taluka: z
    .string({ error: 'Taluka is required' })
    .min(2, 'Taluka must be at least 2 characters')
    .max(100, 'Taluka must not exceed 100 characters')
    .trim(),

  district: z
    .string({ error: 'District is required' })
    .min(2, 'District must be at least 2 characters')
    .max(100, 'District must not exceed 100 characters')
    .trim(),
}).refine((data) => data.pin === data.confirmPin, {
  message: 'PINs do not match',
  path: ['confirmPin']
});

export type OrganizerRegistrationInput = z.infer<typeof organizerRegistrationSchema>;
