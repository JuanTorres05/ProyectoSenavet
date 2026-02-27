import { z } from 'zod';

const telefonoRegex = /^[0-9+\-\s]{7,15}$/;

export const registrarClienteMascotaSchema = z.object({
  cliente: z.object({
    nombre: z.string().min(1, 'El nombre del cliente es obligatorio.').trim(),
    telefono: z
      .string()
      .regex(telefonoRegex, 'El teléfono debe tener entre 7 y 15 dígitos (puede incluir +, - y espacios).'),
    correo: z
      .string()
      .email('El correo no tiene un formato válido.')
      .transform((v) => v.toLowerCase().trim())
  }),
  mascota: z.object({
    nombre: z.string().min(1, 'El nombre de la mascota es obligatorio.').trim(),
    especie: z.string().min(1, 'La especie es obligatoria.').trim(),
    raza: z.string().min(1, 'La raza es obligatoria.').trim()
  })
});
