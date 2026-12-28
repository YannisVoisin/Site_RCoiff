import { z } from "zod";

export const contactSchema = z.object({
  nom: z.string().min(2, { message: "Veuillez entrer un nom d'au moins 2 caractères" }).max(100, { message: "Le nom ne peut pas dépasser 100 caractères" }),
  prenom: z.string().min(2, { message: "Veuillez entrer un prénom d'au moins 2 caractères" }).max(100, { message: "Le prénom ne peut pas dépasser 100 caractères" }),
  email: z.string().email({ message: "Veuillez entrer une adresse email valide" }),
  telephone: z.string().regex(/^\+?[1-9]\d{1,14}$/, { message: "Veuillez entrer un numéro de téléphone valide" }),
  sujet: z.string().min(2, { message: "Veuillez entrer un sujet d'au moins 2 caractères" }).max(200, { message: "Le sujet ne peut pas dépasser 200 caractères" }),
  message: z.string().min(10, { message: "Veuillez entrer un message d'au moins 10 caractères" }),
});

export type ContactFormData = z.infer<typeof contactSchema>;