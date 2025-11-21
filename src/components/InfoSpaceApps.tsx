const InfoCriptoEvent = () => {
  return (
    <section className="py-4 px-3 sm:px-6 bg-[#111122] text-white relative overflow-visible">
      <div className="max-w-6xl mx-auto relative overflow-visible">
        {/* decorative dots centered above the text block (absolute, no layout space) */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 -top-3 transform -translate-x-1/2 z-20 flex items-center gap-2 pointer-events-none"
        >
          <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
        </div>
        {/* Header (decorative dots removed) */}

        {/* Contenido: resalte sin fondo; ancho limitado y espaciado superior/inferior balanceado */}
        <div className="relative mt-3">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
            <div>
              <p className="text-white text-sm leading-relaxed">
                <span className="font-semibold">Criptoconferencia</span> es un
                evento anual con{" "}
                <span className="font-semibold">5 años de trayectoria</span>.
                Aprenderás con destacados expositores internacionales y locales
                en charlas y, este año, habrá una sala de talleres prácticos
                sobre criptomonedas, blockchain, billeteras, exchanges, trading,
                P2P y charlas de mucho valor para público en general y para
                empresarios que estén buscando soluciones a la crisis económica
                y a las restricciones.
              </p>
            </div>

            <div>
              <p className="text-white text-sm leading-relaxed">
                También habrá espacio para{" "}
                <span className="font-semibold">empresarios</span> que quieran
                hacer negocios, contactos y networking, con empresas que traen
                soluciones B2B y proveedores de liquidez en USDT. No habrá
                charlas y paneles aburridos: será una experiencia, ¡no te la
                pierdas!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoCriptoEvent;
