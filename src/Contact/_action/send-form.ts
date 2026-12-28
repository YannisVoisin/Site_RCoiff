"use server";
import { ContactFormData, contactSchema } from "../zod/contact-zod";
import { EmailTemplate } from "../email.template";
import { Resend } from "resend";

export async function sendForm(input: ContactFormData) {
  try {
    const validerData = contactSchema.safeParse(input);

    if (!validerData.success) {
      return {
        success: false,
        message: "Données invalides",
      };
    }

    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;
    if (!apiKey || !contactEmail) {
      console.error("RESEND_API_KEY ou CONTACT_EMAIL manquante");
      return {
        success: false,
        message: "Configuration email manquante côté serveur",
      };
    }

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: "R'Coiff <onboarding@resend.dev>",
      to: [contactEmail],
      replyTo: validerData.data.email,
      subject: `[Contact R'Coiff] ${validerData.data.sujet}`,
      react: EmailTemplate({Nom: validerData.data.nom,prenom: validerData.data.prenom,email: validerData.data.email,telephone: validerData.data.telephone,sujet: validerData.data.sujet,message: validerData.data.message}),
    });

    if (error) {
      console.error("Erreur Resend :", error);
      return {
        success: false,
        message: "Erreur lors de l'envoi de l'email",
      };
    }

    return {
      success: true,
      message: "Formulaire envoyé avec succès",
    };
  } catch (error) {
    console.error("Erreur lors de l'envoi du formulaire :", error);
    return {
      success: false,
      message: "Erreur lors de l'envoi du formulaire",
    };
  }
}