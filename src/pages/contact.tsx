"use client";

import { useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <main className="min-h-screen w-full bg-[#E4D5C7] flex flex-col items-center px-8 pt-28 pb-16">
      <h1 className="text-4xl font-bold mb-12">Contact</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-md p-8 w-full max-w-2xl flex flex-col gap-6"
      >
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Votre message..."
          required
        />
        <Button type="submit">Envoyer</Button>
      </form>
    </main>
  );
}
