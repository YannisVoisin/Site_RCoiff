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
        { nom: "Coupe de cheveux", prix: "20€" },
        { nom: "Coloration", prix: "30€" },
    ],
  },
  {
    titre: "Hommes",
    prestations: [
        { nom: "Coupe de cheveux", prix: "20€" },
        { nom: "Coloration", prix: "30€" },
    ],
  },
  {
    titre: "ENFANTS (3 à 10 ans)",
    prestations: [
        { nom: "Coupe de cheveux", prix: "20€" },
        { nom: "Coloration", prix: "30€" },
    ],
  }
];

export default function Tarifs() {
  return (
    <main className="min-h-screen bg-[#E4D5C7] flex flex-col items-center justify-center p-24">
        <h1 className="text-4xl font-bold mb-15">Tarifs</h1>
        <div className="flex flex-col items-center gap-6">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-semibold mb-4">Dames</h2>
                <ul className="space-y-4">
                    <li className="flex justify-between">
                        <span>Coupe de cheveux</span>
                        <span>20€</span>
                    </li>
                    <li className="flex justify-between">   
                        <span>Coloration</span>
                    </li>
                </ul>
                
            </div> 
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-semibold mb-4">Hommes</h2>
                <ul className="space-y-4">
                    <li className="flex justify-between">
                        <span>Coupe de cheveux</span>
                        <span>20€</span>
                    </li>
                    <li className="flex justify-between">   
                        <span>Coloration</span>
                    </li>
                </ul>
                
            </div>  
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-semibold mb-4">ENFANTS (3 à 10 ans)</h2>
                <ul className="space-y-4">
                    <li className="flex justify-between">
                        <span>Coupe de cheveux</span>
                        <span>20€</span>
                    </li>
                    <li className="flex justify-between">   
                        <span>Coloration</span>
                    </li>
                </ul>
            </div> 
        </div>
    </main>
  );
} 