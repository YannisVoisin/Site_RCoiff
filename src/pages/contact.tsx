"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "../Contact/_actions/zod/contact-zod";

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const {register, handleSubmit, formState: { errors, isSubmitting }, } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    console.log("Données validées :", data);
    // Appel de ta Server Action Resend ici
  };

  const inputClass =
    "w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#9BB098]";

  return (
    <main className="min-h-screen w-full flex flex-col items-center px-8 pt-28 pb-16">
      <h1 className="text-4xl font-bold mb-12">ÉCRIVEZ-NOUS</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="bg-white rounded-lg shadow-md p-8 w-full max-w-2xl flex flex-col gap-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <input
              type="text"
              placeholder="Votre nom"
              className={inputClass}
              {...register("nom")}
            />
            {errors.nom && (
              <p className="text-sm text-red-600 mt-1">{errors.nom.message}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              placeholder="Votre prénom"
              className={inputClass}
              {...register("prenom")}
            />
            {errors.prenom && (
              <p className="text-sm text-red-600 mt-1">{errors.prenom.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <input
              type="email"
              placeholder="Email"
              className={inputClass}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <input
              type="tel"
              placeholder="Téléphone"
              className={inputClass}
              {...register("telephone")}
            />
            {errors.telephone && (
              <p className="text-sm text-red-600 mt-1">{errors.telephone.message}</p>
            )}
          </div>
        </div>

        <div>
          <input
            type="text"
            placeholder="Sujet"
            className={inputClass}
            {...register("sujet")}
          />
          {errors.sujet && (
            <p className="text-sm text-red-600 mt-1">{errors.sujet.message}</p>
          )}
        </div>

        <div>
          <Textarea
            placeholder="Votre message..."
            {...register("message")}
          />
          {errors.message && (
            <p className="text-sm text-red-600 mt-1">{errors.message.message}</p>
          )}
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Envoi..." : "Envoyer"}
        </Button>
      </form>
    </main>
  );
}