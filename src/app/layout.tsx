import Image from "next/image";
import React from "react";
import "./globals.css";

export const metadata = {
  title: "R'Coiff — Salon de coiffure",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="relative min-h-screen bg-[#E4D5C7]">
        <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <Image
            src="/bg-ciseaux2.jpg"
            alt="Ombres végétales fond R'Coiff"
            fill
            priority
            className="object-cover opacity-80"
          />
        </div>

        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}