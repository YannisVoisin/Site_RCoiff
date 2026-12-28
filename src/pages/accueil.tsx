import "./accueil.css";

export default function Accueil() {
  return (
    <>
      <div className="relative w-full">
        <img
          className="h-auto w-full block object-contain"
          src="/assets/banderole.png"
          alt="Banderole"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white flex flex-col items-center gap-6">
          <h2 className="text-2xl">-Salon de coiffure-</h2>
          <h1 className="text-5xl font-bold">{"R' COIFF"}</h1>
          <a
            href="tel:+33223488182"
            className="bg-[#9bb098] p-[10px] m-[5px] rounded-[25px] cursor-pointer hover:bg-[#e4d5c7]"
          >
            Réservation par téléphone
          </a>
        </div>
      </div>
      <div className="flex column">
        <div className="grid grid-cols-5 grid-rows-2 gap-3 w-1/2 m-15 h-[450px]">
          {/* Grande photo du salon */}
          <div className="col-span-3 overflow-hidden rounded-xl">
            <img
              src="/assets/ensembles_1.jpg"
              alt="Photos de groupe n°1"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Réalisation coiffure */}
          <div className="col-span-2 overflow-hidden rounded-xl">
            <img
              src="/assets/plante_centrale.jpg"
              alt="Plante Centrale"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Matériel */}
          <div className="col-span-2 overflow-hidden rounded-xl">
            <img
              src="/assets/postes.jpg"
              alt="Postes du salon"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Équipe */}
          <div className="col-span-3 overflow-hidden rounded-xl">
            <img
              src="/assets/ensembles_2.jpg"
              alt="Photos de groupe n°2"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="white w-1/2 m-15">
          <div>
            <h2 className="text-center text-2xl font-bold mb-7">
              PRÉSENTATION
            </h2>
          </div>
          <p>
            Bienvenue sur le site internet de votre salon de coiffure{" "}
            {"R' Coiff"}, à Liffré depuis 2014.
            <br />
            <br /> Fortes de 30 ans
            {"d'expériences"}, Anaïs, Karine, Céline, Sandra et Amélia sont là
            pour vous accueillir avec le sourire afin de vous faire passer un
            agréable moment de détente grâce notamment aux sièges massants.
            <br />
            <br /> Pour vos cheveux, nous avons sélectionné des produits de
            marque qui se distinguent par leurs qualités et leurs hautes
            cosmeticités.
            <br />
            <br /> Nous nous formons régulièrement aux travers de stage avec nos
            marques.
            <br />
            <br /> Les partenaires produits du salon : REVLON, EUGENE PERMA,
            GAIA (marque végétal éco responsable)
            <br />
            <br /> Recyclage de cheveux (pour capillum) Dons de cheveux (15 cm
            minimum) pour la fabrication de perruques et postiches.
          </p>
        </div>
      </div>
      <h2 className="text-center text-2xl font-bold mb-12">Partenaires</h2>
      <div className="bande">
        <a
          href="https://fr.eugeneperma-professionnel.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/assets/eugene_perma.avif"
            alt="Eugene Perma"
            style={{ animationDelay: "0s" }}
          />
        </a>
        <a
          href="https://nookcosmetics.it/en/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/assets/nook-logo.svg"
            alt="Nook"
            style={{ animationDelay: "-5s" }}
          />
        </a>
        <a
          href="https://www.couleursgaia.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/assets/gaia.jpg"
            alt="Couleurs Gaïa"
            style={{ animationDelay: "-10s" }}
          />
        </a>
        <a
          href="https://www.revlon.fr/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/assets/revlon.svg"
            alt="Revlon"
            style={{ animationDelay: "-15s" }}
          />
        </a>
      </div>
    </>
  );
}
