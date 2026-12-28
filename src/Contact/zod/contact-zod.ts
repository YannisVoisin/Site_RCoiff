import { z } from "zod";

export const contactSchema = z.object({
  nom: z.string().trim().min(2, "Veuillez entrer un nom d'au moins 2 caractères").max(100, "Le nom ne peut pas dépasser 100 caractères"),
  prenom: z.string().trim().min(2, "Veuillez entrer un prénom d'au moins 2 caractères").max(100, "Le prénom ne peut pas dépasser 100 caractères"),
  email: z.string().trim().min(1, "Veuillez entrer une adresse email").pipe(z.email("Veuillez entrer une adresse email valide")),
  telephone: z.string().trim().min(1, "Veuillez entrer un numéro de téléphone").regex(/^(?:(?:\+|00)33[\s.-]?|0)[1-9](?:[\s.-]?\d{2}){4}$/, "Veuillez entrer un numéro de téléphone valide"),
  sujet: z.string().trim().min(2, "Veuillez entrer un sujet d'au moins 2 caractères").max(200, "Le sujet ne peut pas dépasser 200 caractères"),
  message: z.string().trim().min(10, "Veuillez entrer un message d'au moins 10 caractères").max(2000, "Le message ne peut pas dépasser 2000 caractères"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
