export default function PresentationProduits() {
  return (
    <>
      <h2>Produits Gaïa</h2>
      <section className="w-full max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-6 grid-rows-6 gap-4 h-[650px]">
          {/* Grande photo principale */}
          <div className="col-span-3 row-span-4 overflow-hidden rounded-xl">
            <img
              src="/assets/produitsgaia.jpg"
              alt="Photo 1"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Photo horizontale */}
          <div className="col-span-3 row-span-2 overflow-hidden rounded-xl">
            <img
              src="/assets/pochettegaia.jpg"
              alt="Photo 2"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Petite photo */}
          <div className="col-span-2 row-span-2 overflow-hidden rounded-xl">
            <img
              src="/assets/pochettegaia.jpg"
              alt="Photo 3"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Photo verticale */}
          <div className="col-span-1 row-span-3 overflow-hidden rounded-xl">
            <img
              src="/assets/logocolore.jpg"
              alt="Photo 4"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Photo basse 
          <div className="col-span-2 row-span-2 overflow-hidden rounded-xl">
            <img
              src="/assets/marque_photo5.jpg"
              alt="Photo 5"
              className="w-full h-full object-cover"
            />
          </div>*/}
        </div>
      </section>
      <div className="flex justify-center py-10">
        <img
          src="/assets/gaia.jpg"
          alt="Logo de la marque"
          className="w-48 h-auto object-contain"
        />
      </div>
    </>
  );
}
