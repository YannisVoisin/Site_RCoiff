"use client";
import { useState } from "react";

interface Prestation {
  nom: string;
  prix: string;
}
interface CategorieTarif {
  titre: string;
  prestations: Prestation[];
}

const tarifs: CategorieTarif[] = [
  {
    titre: "Dames",
    prestations: [
        { nom: "Shampoing + coupe entretien (4 à 5 semaines) + brushing ", prix: " 36.20€" },
        { nom: "Shampoing + coupe (+ de 5 semaines) + brushing    ", prix: " 37€" },
        { nom: "Shampoing + brushing cheveux court", prix: "20€" },
        { nom: "Couleur", prix: "33€" },
        { nom: "Mèches", prix: " à partir de 42€" },
        { nom: "Décoloration", prix: " 37€" },
        { nom: "Permanente", prix: " à partir de 39€" },
        { nom: "Soin et fixateur  ", prix: " 5,20€" },
        { nom: "Coiffure attachée", prix: "sur devis" },
    ],
  },
  {
    titre: "Hommes",
    prestations: [
        { nom: "Shampoing + coupe + coiffage", prix: "24€" },
    ],
  },
  {
    titre: "ENFANTS (3 à 10 ans)",
    prestations: [
        { nom: "Filles ", prix: "23€" },
        { nom: "Garçons", prix: "18€" },
    ],
  },
  {
    titre: "Taris ado + étudiant",
    prestations: [
        { nom: "Tarif étudiant + adolescent (entre 10 et 25 ans)", prix: "-15%" },
    ],
  }
  
];

export default function Tarifs() {
  // null = toutes les cartes sont fermées au chargement
  const [numCarte, setNumCarte] = useState<number | null>(null);

  const Categorie = (index: number) => {
    setNumCarte(numCarte === index ? null : index);
  };

  return (
   <main className="min-h-screen w-full bg-[#E4D5C7] flex flex-col items-center px-8 pt-28 pb-16">
    <h1 className="text-4xl font-bold mb-12">Tarifs et fidélité</h1>

    <div className="flex flex-col lg:flex-row items-start gap-8 w-full max-w-6xl">
        {/* Colonne Tarifs (s'étire automatiquement avec flex-1) */}
        <div className="flex flex-col gap-6 w-full flex-1">
        {tarifs.map((categorie, index) => {
            const estOuverte = numCarte === index;

          return (
           <div
              key={categorie.titre}
              className="bg-white rounded-lg shadow-md w-full max-w-2xl overflow-hidden"
            >
              {/* En-tête cliquable */}
              <button
                type="button"
                onClick={() => Categorie(index)}
                aria-expanded={estOuverte}
                className="w-full p-8 flex items-center justify-between text-left cursor-pointer hover:bg-neutral-50 transition-colors gap-4"
              >
                <h2 className="text-2xl font-semibold">{categorie.titre}</h2>
                {/* Dessine la flèche qui se tourne a 180° une fois ouverte */}
                <svg
                  className={`w-6 h-6 text-neutral-700 transition-transform duration-300 ${
                    estOuverte ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Contenu déroulant */}
              {estOuverte && (
                <div className="px-8 pb-8 pt-2 border-t border-neutral-100">
                  <ul className="space-y-4">
                    {categorie.prestations.map((item) => (
                      <li key={item.nom} className="flex justify-between gap-4">
                        <span>{item.nom}</span>
                        <span className="font-medium shrink-0">{item.prix}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
        </div>
            {/* Colonne Fidélité */}
            <div className="bg-white rounded-lg shadow-md p-8 w-full lg:w-96 shrink-0">
            <h2 className="text-2xl font-semibold text-center mb-4">Fidélité</h2>
            <p className=" font-bold text-center mb-4">CARTE DE FIDÉLITÉ GRATUITE</p>
            <ul className="list-disc list-inside space-y-2">
                <li>10 passages = 15€ de réduction (sauf coupes enfants)</li>
            </ul>
            <p className="font-bold text-center mb-4">CARTE CADEAUX</p>
            <ul className="list-disc list-inside space-y-2">
                <li>Faites plaisir à un proche</li>
                <li>Du montant de votre choix / Dispo au salon</li>
            </ul>
            </div>
        </div>
    </main>
  );
}