import { z } from "zod";
import { LEAD_SOURCES } from "./types";

export const leadInputSchema = z.object({
  name: z
    .string({ error: "El nombre es obligatorio" })
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z
    .string({ error: "El email es obligatorio" })
    .trim()
    .min(1, "El email es obligatorio")
    .pipe(z.email("Email inválido")),
  phone: z.string().trim().optional(),
  source: z.enum(LEAD_SOURCES, { error: "Selecciona una fuente válida" }),
  productInterest: z.string().trim().optional(),
  budget: z
    .number({ error: "El presupuesto debe ser numérico" })
    .min(0, "El presupuesto debe ser mayor o igual a 0")
    .optional(),
});

export const leadSchema = leadInputSchema.extend({
  id: z.string(),
  createdAt: z.string(),
});

export type LeadInputSchema = z.infer<typeof leadInputSchema>;
