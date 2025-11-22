import { useState } from "react";
import { Activity, ScheduleDay } from "../types/scheduleData";
import scheduleData from "../data/scheduleData.json";

const EventSchedule = () => {
  const currentSchedule: ScheduleDay = scheduleData.schedule[0];
  const [activeSession, setActiveSession] = useState<"mainHall" | "workshopHall">("mainHall");

  if (!currentSchedule || !currentSchedule.activities) {
    return (
      <section className="min-h-screen bg-[#17172D] text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white">
            No hay programación disponible
          </h2>
          <p className="text-[#1753e2] mt-2">
            Próximamente se publicará el cronograma
          </p>
        </div>
      </section>
    );
  }

  const { activities } = currentSchedule;

  // Obtener actividades de ambas salas
  const mainHallActivities = activities.mainHall || [];
  const workshopHallActivities = activities.workshopHall || [];

  // SVG de elementos cripto
  const CryptoBackground = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Bitcoin Symbol */}
      <svg
        className="absolute top-10 left-10 w-8 h-8 text-[#1753e2]/20"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"
        />
        <path fill="currentColor" d="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7z" />
      </svg>

      {/* Blockchain Nodes */}
      <svg
        className="absolute top-20 right-20 w-6 h-6 text-[#6769ac]/20"
        viewBox="0 0 24 24"
      >
        <circle cx="4" cy="12" r="2" fill="currentColor" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <circle cx="20" cy="12" r="2" fill="currentColor" />
        <line
          x1="6"
          y1="12"
          x2="10"
          y2="12"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="14"
          y1="12"
          x2="18"
          y2="12"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      {/* Crypto Chart */}
      <svg
        className="absolute bottom-20 left-20 w-8 h-8 text-[#6769ac]/20"
        viewBox="0 0 24 24"
      >
        <polyline
          points="3,14 7,10 11,14 15,8 19,12 21,10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>

      {/* Network */}
      <svg
        className="absolute bottom-10 right-10 w-6 h-6 text-[#1753e2]/20"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="6" r="2" fill="currentColor" />
        <circle cx="18" cy="12" r="2" fill="currentColor" />
        <circle cx="6" cy="12" r="2" fill="currentColor" />
        <circle cx="12" cy="18" r="2" fill="currentColor" />
        <line
          x1="12"
          y1="8"
          x2="12"
          y2="16"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="8.5"
          y1="10.5"
          x2="15.5"
          y2="13.5"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="8.5"
          y1="13.5"
          x2="15.5"
          y2="10.5"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    </div>
  );

  // Componente para renderizar una actividad
  const ActivityItem = ({ activity }: { activity: Activity }) => (
    <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-[#1753e2]/30 transition-all duration-200 hover:transform hover:scale-[1.01] backdrop-blur-sm">
      <div className="space-y-2">
        {/* Fila superior - Hora y Categoría */}
        <div className="flex justify-between items-center">
          <span className="font-mono text-[#1753e2] font-bold text-sm">
            {activity.time}
          </span>
          <span className="text-white font-semibold text-xs bg-[#1753e2]/20 px-2 py-1 rounded">
            {activity.category}
          </span>
        </div>

        {/* Fila media - Título */}
        <div>
          <h3 className="text-white font-medium text-sm leading-tight">
            {activity.title}
          </h3>
        </div>

        {/* Fila inferior - Speaker y Tipo */}
        <div className="flex justify-between items-center">
          {activity.speaker && (
            <p className="text-[#6769ac] text-xs leading-relaxed flex-1 pr-2">
              {activity.speaker}
            </p>
          )}
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium bg-[#1753e2]/10 text-[#6769ac] border border-[#1753e2]/20">
            <i className={`${activity.icon} text-xs`}></i>
            <span>{activity.type}</span>
          </span>
        </div>
      </div>
    </div>
  );

  // Componente para el selector de salas (solo móvil)
  const RoomSelector = () => (
    <div className="flex justify-center mb-6 lg:hidden">
      <div className="bg-[#141427] rounded-xl p-1 flex border border-[#373C84]">
        <button
          onClick={() => setActiveSession("mainHall")}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 ${
            activeSession === "mainHall"
              ? "bg-[#1753e2] text-white shadow-lg"
              : "text-[#6769ac] hover:text-white"
          }`}
        >
          Sala Principal
        </button>
        <button
          onClick={() => setActiveSession("workshopHall")}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 ${
            activeSession === "workshopHall"
              ? "bg-[#1753e2] text-white shadow-lg"
              : "text-[#6769ac] hover:text-white"
          }`}
        >
          Sala de Talleres
        </button>
      </div>
    </div>
  );

  return (
    <section
      id="cronograma"
      className="min-h-screen bg-gradient-to-br from-[#17172D] to-[#191932] text-white relative overflow-hidden"
    >
      <CryptoBackground />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 sm:mb-6 text-[#FFFFFF] drop-shadow-lg">
            Cronograma del Evento
          </h2>

          <div className="flex items-center justify-center gap-4 text-sm text-[#6769ac]">
            <div className="flex items-center gap-1">
              <i className="bx bx-calendar text-xs"></i>
              <span>6 de diciembre 2025</span>
            </div>
            <div className="w-1 h-1 bg-[#ecf0fa] rounded-full"></div>
            <div className="flex items-center gap-1">
              <i className="bx bx-time text-xs"></i>
              <span>08:30 - 22:00</span>
            </div>
          </div>
        </div>

        {/* Selector de salas (solo móvil) */}
        <RoomSelector />

        {/* Vista de escritorio - dos columnas */}
        <div className="hidden lg:grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Columna izquierda - Sala Principal */}
          <div className="flex-1">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-white mb-2">Sala Principal</h3>
              <p className="text-[#6769ac] text-sm">Conferencias, paneles y charlas principales</p>
            </div>
            <div className="space-y-3">
              {mainHallActivities.map((activity, idx) => (
                <ActivityItem key={idx} activity={activity} />
              ))}
            </div>
          </div>

          {/* Columna derecha - Sala de Talleres */}
          <div className="flex-1">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-white mb-2">Sala de Talleres</h3>
              <p className="text-[#6769ac] text-sm">Talleres prácticos y sesiones interactivas</p>
            </div>
            <div className="space-y-3">
              {workshopHallActivities.map((activity, idx) => (
                <ActivityItem key={idx} activity={activity} />
              ))}
            </div>
          </div>
        </div>

        {/* Vista móvil - una columna con selector */}
        <div className="lg:hidden">
          {activeSession === "mainHall" && (
            <div className="space-y-3">
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-white mb-2">Sala Principal</h3>
                <p className="text-[#6769ac] text-sm">Conferencias, paneles y charlas principales</p>
              </div>
              {mainHallActivities.map((activity, idx) => (
                <ActivityItem key={idx} activity={activity} />
              ))}
            </div>
          )}

          {activeSession === "workshopHall" && (
            <div className="space-y-3">
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-white mb-2">Sala de Talleres</h3>
                <p className="text-[#6769ac] text-sm">Talleres prácticos y sesiones interactivas</p>
              </div>
              {workshopHallActivities.map((activity, idx) => (
                <ActivityItem key={idx} activity={activity} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 pt-6 border-t border-white/10">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#1753e2] rounded-full flex-shrink-0"></div>
              <span className="text-white">Conferencias</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#444484] rounded-full flex-shrink-0"></div>
              <span className="text-white">Talleres Prácticos</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#150d77] rounded-full flex-shrink-0"></div>
              <span className="text-white">Networking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#373C84] rounded-full flex-shrink-0"></div>
              <span className="text-white">Fiesta de cierre</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventSchedule;