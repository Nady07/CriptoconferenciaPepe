const infoCriptoEvent = {
  titulo: "6ta Edición de Criptoconferencia",
  descripcion: "",
};

const InfoCriptoEvent = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#111122] to-[#111122] text-white py-1 px-2 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
            <span className="text-[#1753e2] text-sm font-semibold">EVENTO ANUAL</span>
            <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            {infoCriptoEvent.titulo}
          </h2>
          
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#1753e2] to-[#6769ac] rounded-full mx-auto mb-4"></div>
        </div>



{/* Contenido */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
  {/* Columna izquierda */}
  <div className="space-y-4">
    <p className="text-[#CCCCFF] text-sm leading-relaxed">

            <span className="font-semibold text-white">Criptoconferencia</span>  es un evento anual con
            <span className="font-semibold text-white"> 5 años de trayectoria</span>. Aprenderás con destacados expositores internacionales y locales en charlas y este año habrá sala de talleres prácticos sobre criptomonedas, blockchain, billeteras, exchanges, trading, P2P y charlas de mucho valor para publico en general y empresarios que estén buscando soluciones a la crisis económica y restricciones.
  
    </p>

  </div>

  {/* Columna derecha */}
  <div className="space-y-4">
    <p className="text-[#CCCCFF] text-sm leading-relaxed"> 
También habrá espacio para <span className="font-semibold text-white">empresarios </span> 
que quieran hacer negocios, contactos y networking, con empresas que traen soluciones B2B y proveedores de liquidez en USDT.
    </p>
  </div>
</div>


      </div>
    </section>
  );
};

export default InfoCriptoEvent;