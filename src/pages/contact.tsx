"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "../Contact/zod/contact-zod";
import { useState, useTransition } from "react";
import { sendForm } from "../Contact/_action/send-form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";


type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
    const [isSuccess, setIsSuccess] = useState(false);
    const [isSubmitting, startTransition] = useTransition();
    const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    console.log("Données validées :", data);
    startTransition(async () => {
        const response = await sendForm(data);
        if (response.success) {
            setIsSuccess(true);
            form.reset(); // Réinitialiser le formulaire après un envoi réussi
        } else {
            setIsSuccess(false);
            form.setError("root.serverError", { message: response.message, type: "500" });
        }
    });
  };

  const inputClass = 
    "w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#9BB098]";

  return (
    <main className="min-h-screen w-full flex flex-col items-center px-8 pt-28 pb-16">
      <h1 className="text-4xl font-bold mb-12">ÉCRIVEZ-NOUS</h1>
        {isSuccess && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4">
            <p>Votre message a été envoyé avec succès !</p>
          </div>
        )}
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="bg-white rounded-lg shadow-md p-8 w-full max-w-2xl flex flex-col gap-6"
      >

       { form.formState.errors.root?.serverError?.message &&
        <Alert variant="destructive"> 
            <AlertCircleIcon />
            <AlertTitle>Erreur</AlertTitle>
            <AlertDescription>
                {form.formState.errors.root?.serverError?.message}
            </AlertDescription>
        </Alert>}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <input
              type="text"
              placeholder="Votre nom"
              className={inputClass}
              {...form.register("nom")}
            />
            {form.formState.errors.nom && (
              <p className="text-sm text-red-600 mt-1">{form.formState.errors.nom.message}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              placeholder="Votre prénom"
              className={inputClass}
              {...form.register("prenom")}
            />
            {form.formState.errors.prenom && (
              <p className="text-sm text-red-600 mt-1">{form.formState.errors.prenom.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <input
              type="email"
              placeholder="Email"
              className={inputClass}
              {...form.register("email")}
            />
            {form.formState.errors.email && (
              <p className="text-sm text-red-600 mt-1">{form.formState.errors.email.message}</p>
            )}
          </div>

          <div>
            <input
              type="tel"
              placeholder="Téléphone"
              className={inputClass}
              {...form.register("telephone")}
            />
            {form.formState.errors.telephone && (
              <p className="text-sm text-red-600 mt-1">{form.formState.errors.telephone.message}</p>
            )}
          </div>
        </div>

        <div>
          <input
            type="text"
            placeholder="Sujet"
            className={inputClass}
            {...form.register("sujet")}
          />
          {form.formState.errors.sujet && (
            <p className="text-sm text-red-600 mt-1">{form.formState.errors.sujet.message}</p>
          )}
        </div>

        <div>
          <Textarea
            placeholder="Votre message..."
            {...form.register("message")}
          />
          {form.formState.errors.message && (
            <p className="text-sm text-red-600 mt-1">{form.formState.errors.message.message}</p>
          )}
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Envoi..." : "Envoyer"}
        </Button>
      </form>
    </main>
  );
}