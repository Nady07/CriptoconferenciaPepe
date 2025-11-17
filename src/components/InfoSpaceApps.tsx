// Datos con iconos Boxicons para cada dato importante
const infoCriptoEvent = {
  titulo: "6ta Edición de Criptoconferencia Santa Cruz 2025",
  descripcion: "",
};

const InfoCriptoEvent = () => {
  return (
    <section className="relative bg-[#0b0b1b] text-white py-10 px-1 sm:px-8 overflow-hidden">
      {/* Título */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 mb-3">
          <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
          <span className="text-[#1753e2] text-sm font-semibold uppercase tracking-wide">EDICIÓN ESPECIAL 2025</span>
          <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
        </div>
        
       <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          {infoCriptoEvent.titulo}
        </h2>
        
        <div className="w-20 h-1 bg-gradient-to-r from-[#1753e2] to-[#6769ac] rounded-full mx-auto"></div>
      </div>

      {/* Descripción en dos columnas compactas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
        {/* Columna izquierda */}
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-6 h-6 bg-[#1753e2]/20 rounded-full flex items-center justify-center mt-1">
              <i className="bx bx-calendar-star text-[#1753e2] text-sm"></i>
            </div>
            <p className="text-[#CCCCFF] text-sm leading-relaxed">
              <span className="font-semibold text-white">5 años de trayectoria</span> en eventos anuales. 
              Aprenderás con destacados expositores internacionales y locales en charlas especializadas.
            </p>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-6 h-6 bg-[#6769ac]/20 rounded-full flex items-center justify-center mt-1">
              <i className="bx bx-chart text-[#6769ac] text-sm"></i>
            </div>
            <p className="text-[#CCCCFF] text-sm leading-relaxed">
              <span className="font-semibold text-white">Sala de talleres prácticos</span> sobre criptomonedas, 
              blockchain, billeteras, exchanges, trading y P2P.
            </p>
          </div>
        </div>

        {/* Columna derecha */}
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-6 h-6 bg-[#444484]/20 rounded-full flex items-center justify-center mt-1">
              <i className="bx bx-briefcase text-[#444484] text-sm"></i>
            </div>
            <p className="text-[#CCCCFF] text-sm leading-relaxed">
              <span className="font-semibold text-white">Espacio para empresarios</span> que buscan hacer negocios, 
              contactos y networking con soluciones B2B.
            </p>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-6 h-6 bg-[#150d77]/20 rounded-full flex items-center justify-center mt-1">
              <i className="bx bx-trending-up text-[#150d77] text-sm"></i>
            </div>
            <p className="text-[#CCCCFF] text-sm leading-relaxed">
              <span className="font-semibold text-white">Proveedores de liquidez</span> en USDT y charlas de valor 
              para enfrentar la crisis económica.
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default InfoCriptoEvent;