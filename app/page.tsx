"use client";

import { animals, totalCount, totalTerrestrialCount } from "./data/animals";
import AnimalModal from "./components/AnimalModal";
import { useState } from "react";

export default function Home() {
  const [selectedAnimal, setSelectedAnimal] = useState<string | null>(null);

  const formatNumber = (num: number): string => {
    return new Intl.NumberFormat("fr-FR").format(num);
  };

  const handleAnimalClick = (animalId: string) => {
    setSelectedAnimal(animalId);
  };

  const handleCloseModal = () => {
    setSelectedAnimal(null);
  };

  const selectedAnimalData = selectedAnimal
    ? animals.find((a) => a.id === selectedAnimal)
    : null;

  return (
    <main className="relative bg-gradient-to-b from-blue-50 via-white to-orange-50 min-h-screen">
      {/* Mobile Warning */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-amber-400 text-gray-900 p-4 text-center z-50 shadow-md">
        <p className="text-sm font-bold">
          💻 Ce site est optimisé pour les ordinateurs de bureau
        </p>
      </div>

      {/* Introduction Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 text-center space-y-8 pt-16 md:pt-0 bg-gradient-to-br from-blue-100 via-white to-orange-100">
        <div className="max-w-5xl space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gray-900">
            Animaux Abattus en France
          </h1>
          <div className="space-y-6 text-xl md:text-2xl">
            <div className="inline-block bg-gradient-to-r from-orange-400 to-pink-500 text-white px-8 py-4 rounded-full shadow-xl">
              <p className="text-5xl md:text-7xl font-bold">
                {formatNumber(totalCount)}
              </p>
            </div>
            <p className="text-gray-700 text-2xl md:text-3xl font-medium">
              animaux d'élevage doués de sensibilité ont été abattus en France en
              2023
            </p>
            <p className="text-lg text-gray-600 mt-8">
              dont {formatNumber(totalTerrestrialCount)} animaux terrestres
            </p>
          </div>
          <div className="mt-16 space-y-4">
            <p className="text-gray-600 text-lg">
              Cliquez sur un animal ci-dessous pour visualiser l'ampleur
            </p>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              Chaque icône représente un animal. Défilez pour prendre conscience de l'immensité de ces chiffres.
            </p>
          </div>
        </div>
      </section>

      {/* Animal Buttons Grid */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            Explorez par espèce
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-12 text-center">
            Une surprise vous attend à la fin de chaque défilement
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {animals.map((animal) => (
              <button
                key={animal.id}
                onClick={() => handleAnimalClick(animal.id)}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-orange-300"
              >
                <div className="text-6xl md:text-7xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {animal.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                  {animal.name}
                </h3>
                <p className="text-2xl md:text-3xl font-bold text-orange-500 mb-2">
                  {formatNumber(animal.count)}
                </p>
                <p className="text-sm text-gray-600">
                  en {animal.year}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Final Summary Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 text-center space-y-8 bg-gradient-to-br from-orange-100 via-white to-blue-100">
        <div className="max-w-4xl space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-gray-900">
            Total en 2023
          </h2>
          <div className="space-y-6">
            <div className="inline-block bg-gradient-to-r from-orange-400 to-pink-500 text-white px-12 py-6 rounded-full shadow-2xl">
              <p className="text-5xl md:text-7xl font-bold">
                {formatNumber(totalCount)}
              </p>
            </div>
            <p className="text-2xl md:text-3xl text-gray-700 font-medium">
              animaux abattus
            </p>
          </div>
          <div className="mt-16 space-y-4 text-sm md:text-base text-gray-600 max-w-2xl mx-auto bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg">
            <p>
              <strong>Source:</strong>{" "}
              <a
                href="https://www.l214.com/animaux/statistiques-nombre-animaux-abattus-france-viande/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline font-medium"
              >
                L214 - Statistiques nombre d'animaux abattus en France
              </a>
            </p>
            <p className="text-xs text-gray-500 mt-4">
              Cette visualisation est inspirée de{" "}
              <a
                href="https://omgspace.net"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                OMG SPACE
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedAnimalData && (
        <AnimalModal
          animal={selectedAnimalData}
          onClose={handleCloseModal}
        />
      )}
    </main>
  );
}
