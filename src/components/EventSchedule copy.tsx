

const schedule = [
  {
    day: "VIERNES 6 DE DICIEMBRE",
    date: "6 de Diciembre 2025",
    activities: [
      { time: "14:30", category: "Registro", title: "Acreditación de entradas", type: "Registro", icon: "bx bx-user-check" },
      { time: "15:00", category: "Inauguración", title: "Apertura de la cripto conferencia", speaker: "Alison Berbetty", type: "Inauguración", icon: "bx bx-microphone" },
      { time: "15:15", category: "Conferencia", title: "Adopción empresarial de bitcoin", speaker: "Leopoldo Bebchuk – Jefe de producto de MicroStrategy", type: "Conferencia", icon: "bx bx-trending-up" },
      { time: "15:45", category: "Conferencia", title: "Tokenización", speaker: "Huascar Miranda – Gerente de Blockchain Consultora", type: "Conferencia", icon: "bx bx-coin" },
      { time: "16:15", category: "Panel", title: "Panel: Ecosistema Boliviano de blockchain y cripto", speaker: "Huascar Miranda, Gabriela Melendres, Fritz Reckling, Cecilia Contreras", type: "Panel", icon: "bx bx-group" },
      { time: "16:45", category: "Conferencia", title: "Charla: Cómo progresar con cripto en tiempos de crisis", speaker: "Pedro Rey – CriptoEducador", type: "Conferencia", icon: "bx bx-chart" },
      { time: "17:15", category: "Networking", title: "COFFEE BREAK Y NETWORKING", type: "Networking", icon: "bx bx-coffee" },
      { time: "17:30", category: "Panel", title: "Panel: Regulación y desafíos para la adopción", speaker: "Ph.D.c. F. Fabian Espinoza, Mtr Wilson Veliz, Economista Wilbur Brun", type: "Panel", icon: "bx bx-balance" },
      { time: "18:00", category: "Conferencia", title: "Charla sobre Meru APP", speaker: "Carlos Neira – CoFounder Meru", type: "Conferencia", icon: "bx bx-mobile" },
      { time: "18:30", category: "Panel", title: "Panel: Actualidad y proyección a futuro", speaker: "Samuel Doria Medina, Regulador invitado", type: "Panel", icon: "bx bx-globe" },
      { time: "19:00", category: "Conferencia", title: "Bitget exchange y P2P", speaker: "Representante de Bitget Exchange", type: "Conferencia", icon: "bx bx-transfer" },
      { time: "19:30", category: "Panel", title: "Panel de expositores", type: "Panel", icon: "bx bx-user-voice" },
      { time: "20:00", category: "Clausura", title: "Cierre del evento a cargo de organizadores", type: "Clausura", icon: "bx bx-flag" },
    ],
  },
];

const EventSchedule = () => {
  const { activities } = schedule[0];

  return (
    <section className="min-h-screen bg-[#191932] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Columna izquierda - Timeline */}
          <div>
            <div className="text-center lg:text-left mb-8">
              <h2 className="text-3xl font-bold mb-4 text-white">
                Cronograma del Evento
              </h2>

              
              <p className="text-blue-300 text-lg font-semibold">
                Viernes 6 de Diciembre 2025
              </p>
            </div>

            {/* Timeline */}
            <div className="relative">
              {/* Línea vertical */}
              <div className="absolute left-6 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500"></div>
              
              <ul className="space-y-6">
                {activities.map(({ time, category, title, speaker, type, icon }, idx) => (
                  <li key={idx} className="relative">
                    {/* Punto en la línea */}
                    <div className="absolute left-6 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-[#191932] shadow-lg z-10"></div>
                    
                    {/* Contenido de la actividad */}
                    <div className="ml-12">
                      <div className="bg-white/10 rounded-2xl p-6 border border-white/20 hover:border-blue-400/50 transition-all duration-300 hover:transform hover:scale-[1.02]">
                        <div className="grid grid-cols-2 gap-4">
                          {/* Columna 1 - Hora y Categoría */}
                          <div className="space-y-2">
                            <span className="font-mono text-blue-400 font-bold text-xl block">
                              {time}
                            </span>
                            <span className="text-white font-bold text-lg block">
                              {category}
                            </span>
                            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                              type === 'Conferencia' ? 'bg-blue-500/30 text-blue-200' :
                              type === 'Panel' ? 'bg-purple-500/30 text-purple-200' :
                              type === 'Networking' ? 'bg-green-500/30 text-green-200' :
                              type === 'Inauguración' ? 'bg-yellow-500/30 text-yellow-200' :
                              'bg-gray-500/30 text-gray-200'
                            }`}>
                              <i className={`${icon} text-base`}></i>
                              <span>{type}</span>
                            </span>
                          </div>
                          
                          {/* Columna 2 - Título y Speaker */}
                          <div className="space-y-3">
                            <h3 className="text-white font-semibold text-lg leading-tight">
                              {title}
                            </h3>
                            {speaker && (
                              <p className="text-blue-200 text-base leading-relaxed">
                                {speaker}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Columna derecha - Imagen/Placeholder */}
          <div className="flex flex-col items-center justify-center sticky top-8">
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl p-8 border border-white/20 w-full">
              <div className="aspect-video bg-gray-600/30 rounded-2xl flex items-center justify-center mb-6">
                <div className="text-center">
                  <i className="bx bx-image-alt text-6xl text-gray-400 mb-4"></i>
                  <p className="text-gray-400 text-lg">Imagen del evento</p>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Conferencia de Criptotecnología
                </h3>
                <p className="text-blue-200 text-lg mb-6">
                  Únete a los principales expertos en blockchain y cripto de Bolivia
                </p>
                
                <div className="space-y-3 text-base text-gray-300">
                  <div className="flex items-center justify-center gap-3">
                    <i className="bx bx-calendar text-blue-400 text-xl"></i>
                    <span className="text-lg">Viernes 6 de Diciembre 2025</span>
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <i className="bx bx-time text-blue-400 text-xl"></i>
                    <span className="text-lg">14:30 - 20:00 horas</span>
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <i className="bx bx-map text-blue-400 text-xl"></i>
                    <span className="text-lg">Ubicación por confirmar</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EventSchedule;