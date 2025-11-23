import { useState, useEffect, useRef } from "react";

interface Lead {
  id: number;
  name: string;
  role: string;
  email: string;
  image: string;
  tags?: string[];
  twitter?: string;
  linkedin?: string;
  year?: string;
}

// Lista original de leads
const originalLeads: Lead[] = [
  {
    id: 1,
    name: "Luishiño Pericena",
    role: "Lead de Desarrollo",
    email: "luishino@spaceapps.org",
    image: "/leads/LuishinoPericena.jpg",
    tags: ["Blockchain", "React"],
    twitter: "@luishino",
    linkedin: "luishino-pericena",
    year: "2023",
  },
  {
    id: 2,
    name: "Jesus",
    role: "Lead de Diseño",
    email: "jesus@spaceapps.org",
    image: "/leads/ArianeSomoza.jpg",
    tags: ["UI/UX", "Figma"],
    twitter: "@jesusp",
    year: "2023",
  },
  {
    id: 3,
    name: "Ariane Somoza",
    role: "Lead de Marketing",
    email: "ariane@spaceapps.org",
    image: "/leads/Nicolas.jpg",
    tags: ["Marketing", "Redes"],
    linkedin: "ariane",
    year: "2025",
  },
  {
    id: 4,
    name: "Valeria Peralta Vasquez",
    role: "Lead de Comunidad",
    email: "vleria@spaceapps.org",
    image: "/leads/SusanaCamachoLobo.jpg",
    tags: ["Comunidad", "Eventos"],
    twitter: "@vleria",
    linkedin: "vleria",
    year: "2025",
  },
  {
    id: 5,
    name: "Susana Camacho Lobo",
    role: "Lead de Organización",
    email: "susana@spaceapps.org",
    image: "/leads/ValeriaPeraltaVasquez.jpg",
    tags: ["Organización", "Planificación"],
    twitter: "@susana",
    year: "2025",
  },
  {
    id: 6,
    name: "Nicolas Crespo",
    role: "Lead de Soporte",
    email: "nicolas@spaceapps.org",
    image: "/leads/AndreLaruta.jpg",
    tags: ["Soporte", "Técnica"],
    linkedin: "nicolas",
    year: "2025",
  },
  {
    id: 7,
    name: "Wendy Nayeli",
    role: "Lead de Relaciones",
    email: "wendy@spaceapps.org",
    image: "/leads/wendy.jpg.jpg",
    tags: ["Relaciones", "Comunicación"],
    twitter: "@wendy",
    year: "2025",
  },
  {
    id: 8,
    name: "Andrea Laruta",
    role: "Lead de Logística",
    email: "andrea@spaceapps.org",
    image: "/leads/LuishinoPericena.jpg",
    tags: ["Logística", "Coordinación"],
    linkedin: "andrea",
    year: "2025",
  },
];

// Función para mezclar array aleatoriamente (Fisher-Yates algorithm)
const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const LeadsPage = () => {
  const [current, setCurrent] = useState(0);
  const [leads, setLeads] = useState<Lead[]>([]);
  // const storyRef = useRef<HTMLDivElement>(null);
  const membersRef = useRef<HTMLDivElement>(null);

  // Mezclar leads aleatoriamente al cargar el componente
  useEffect(() => {
    setLeads(shuffleArray(originalLeads));
  }, []);

  const nextLead = () => setCurrent((prev) => (prev + 1) % leads.length);
  const prevLead = () =>
    setCurrent((prev) => (prev - 1 + leads.length) % leads.length);

  // Función para desplazarse a la sección de historia
  // const scrollToStory = () => {
  //   storyRef.current?.scrollIntoView({ behavior: 'smooth' });
  // };

  // Función para desplazarse a la sección de miembros
  const scrollToMembers = () => {
    membersRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="relative w-full min-h-screen overflow-hidden"
      style={{ backgroundColor: "#191B39" }}
    >
      {/* Banner de fondo con imagen espacial */}
      <div className="relative w-full h-[480px] md:h-[450px] rounded-b-3xl overflow-hidden shadow-2xl border-b-2 border-[#E1F529]/60">
        {/* Fondo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://spaceappssantacruz.web.app/banner/banner4.png')",
          }}
        ></div>
        {/* Gradiente oscuro para contraste */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#191B39]"></div>

        {/* Contenido central */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          {/* Título */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg">
            <span className="text-[#E1F529]">Space Apps </span>
            Local Leads <span className="text-[#E1F529]">Santa Cruz</span>
          </h1>
          <p className="text-[#E1F529] text-md md:text-lg font-medium mt-2">
            Nuestra Tripulación a través del tiempo
          </p>

          {/* Botones de navegación */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button
              onClick={scrollToMembers}
              className="px-5 py-2 bg-[#E1F529] hover:bg-[#c9dc12] text-[#191B39] font-medium rounded-lg transition-colors"
            >
              Conoce a nuestro equipo
            </button>
            {/* <button 
              onClick={scrollToStory}
              className="px-5 py-2 border-2 border-[#E1F529] text-[#E1F529] hover:bg-[#E1F529]/10 font-medium rounded-lg transition-colors"
            >
              Nuestra Historia
            </button> */}
          </div>
        </div>

        {/* Sedes abajo */}
        <div className="absolute bottom-4 inset-x-0 flex justify-center gap-8 items-center z-20">
          {/* UPB 2023 */}
          <div className="flex flex-col items-center">
            <img
              src="./logo/upb.png"
              alt="UPB"
              className="h-12 md:h-14 object-contain drop-shadow-lg"
            />
            <span className="text-white text-sm mt-1">UPB 2023</span>
          </div>
          {/* UCB 2025-2025 */}
          <div className="flex flex-col items-center">
            <img
              src="./logo/ucb.png"
              alt="UCB"
              className="h-12 md:h-14 object-contain drop-shadow-lg"
            />
            <span className="text-white text-sm mt-1">UCB 2025-2025</span>
          </div>
        </div>
      </div>

      {/* Efecto de estrellas */}
      <div className="absolute inset-0 z-0">
        {[...Array(80)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 2}px`,
              height: `${Math.random() * 2}px`,
              animationDuration: `${2 + Math.random() * 5}s`,
              opacity: `${0.3 + Math.random() * 0.7}`,
            }}
          ></div>
        ))}
      </div>

      {/* Sección de Miembros */}
      <div
        ref={membersRef}
        className="relative z-10 flex flex-col items-center px-4 pt-8 pb-12 gap-6"
      >
        {/* Tarjeta de presentación */}
        <div
          className="relative w-full max-w-2xl backdrop-blur-md rounded-xl shadow-lg p-6 border"
          style={{ backgroundColor: "#242748", borderColor: "#E1F52930" }}
        >
          {/* Año de incorporación */}
          <div
            className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-[#191B39] font-bold px-3 py-1 rounded-full text-xs"
            style={{ backgroundColor: "#E1F529" }}
          >
            Incorporado en {leads[current]?.year}
          </div>

          {/* Contenido de la tarjeta */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Imagen del lead */}
            <div className="relative">
              <div
                className="relative w-32 h-32 rounded-full overflow-hidden"
                style={{ border: "4px solid #E1F529" }}
              >
                <img
                  src={leads[current]?.image}
                  alt={leads[current]?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-[#E1F529] font-bold px-3 py-1 rounded-full text-xs whitespace-nowrap shadow-lg border"
                style={{ backgroundColor: "#191B39", borderColor: "#E1F529" }}
              >
                {leads[current]?.role}
              </div>
            </div>

            {/* Información del lead */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-xl font-bold text-white mb-2">
                {leads[current]?.name}
              </h2>
              <p className="text-[#E1F529] mb-3 flex items-center justify-center md:justify-start text-sm">
                <i className="bx bx-envelope text-[#E1F529] mr-2"></i>
                {leads[current]?.email}
              </p>

              {/* Etiquetas */}
              <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                {leads[current]?.tags?.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: "#191B39", color: "#E1F529" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Redes sociales */}
              <div className="flex gap-3 text-lg justify-center md:justify-start">
                {leads[current]?.twitter && (
                  <a
                    href={`https://twitter.com/${leads[current]?.twitter?.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E1F529] hover:text-[#c9dc12] transition transform hover:scale-110"
                  >
                    <i className="bx bxl-twitter"></i>
                  </a>
                )}
                {leads[current]?.linkedin && (
                  <a
                    href={`https://linkedin.com/in/${leads[current]?.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E1F529] hover:text-[#c9dc12] transition transform hover:scale-110"
                  >
                    <i className="bx bxl-linkedin"></i>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Botones de navegación */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={prevLead}
            className="flex items-center px-4 py-2 text-[#E1F529] font-medium rounded-lg transition-all transform hover:scale-105 shadow-lg border"
            style={{ backgroundColor: "#242748", borderColor: "#E1F52930" }}
          >
            <i className="bx bx-chevron-left text-xl mr-1"></i> Anterior
          </button>
          <button
            onClick={nextLead}
            className="flex items-center px-4 py-2 text-[#E1F529] font-medium rounded-lg transition-all transform hover:scale-105 shadow-lg border"
            style={{ backgroundColor: "#242748", borderColor: "#E1F52930" }}
          >
            Siguiente <i className="bx bx-chevron-right text-xl ml-1"></i>
          </button>
        </div>

        {/* Miniaturas de leads */}
        <div className="mt-8">
          <h3 className="text-[#E1F529] text-center text-md font-semibold mb-3">
            Selecciona un Tripulante
          </h3>
          <div className="flex gap-3 justify-center overflow-x-auto pb-2 px-2">
            {leads.map((lead, idx) => (
              <div
                key={lead.id}
                onClick={() => setCurrent(idx)}
                className={`flex flex-col items-center cursor-pointer transition-all ${
                  current === idx
                    ? "transform scale-110 rounded-xl"
                    : "opacity-80 hover:opacity-100"
                }`}
                style={
                  current === idx ? { boxShadow: "0 0 0 2px #E1F529" } : {}
                }
              >
                <div className="relative">
                  <div
                    className={`absolute inset-0 rounded-full ${
                      current === idx ? "animate-ping opacity-20" : ""
                    }`}
                    style={{ backgroundColor: "#E1F529" }}
                  ></div>
                  <img
                    src={lead.image}
                    alt={lead.name}
                    className="w-12 h-12 rounded-full object-cover shadow"
                    style={{ border: "2px solid #E1F529" }}
                  />
                </div>
                <span className="text-white text-xs mt-1 font-medium text-center max-w-14 truncate">
                  {lead.name.split(" ")[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mensaje de motivación */}
        {/* <div className="mt-8 text-center max-w-2xl">
          <p className="text-[#E1F529] text-sm italic">
            "Cada año crecemos, aprendemos y nos superamos. ¿Te unirás a nosotros en la próxima misión?"
          </p>
          <button 
            onClick={scrollToStory}
            className="mt-3 px-4 py-2 border-2 border-[#E1F529] text-[#E1F529] hover:bg-[#E1F529]/10 font-medium rounded-lg text-sm transition-colors"
          >
            Conoce nuestra historia
          </button>
        </div> */}

        {/* Elemento decorativo de órbita */}
        <div className="mt-8 w-64 opacity-50">
          <svg viewBox="0 0 500 100" className="w-full">
            <path
              d="M0,50 Q250,0 500,50"
              fill="none"
              stroke="#E1F529"
              strokeWidth="2"
              strokeDasharray="6,6"
            />
            <circle cx="250" cy="50" r="4" fill="#E1F529" />
          </svg>
        </div>
      </div>

      {/* Sección de Historia */}
      {/* <div ref={storyRef} className="relative z-10 px-4 pb-16">
        <div className="w-full max-w-3xl mx-auto backdrop-blur-md rounded-xl shadow-lg p-6 border" style={{ backgroundColor: '#242748', borderColor: '#E1F52930' }}>
          <h2 className="text-2xl font-bold text-[#E1F529] mb-6 text-center">Nuestra Historia</h2>
          
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="text-[#191B39] font-bold rounded-full h-8 w-8 flex items-center justify-center mr-4 flex-shrink-0" style={{ backgroundColor: '#E1F529' }}>1</div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Los Inicios (2023)</h3>
                <p className="text-[#707184]">Todo comenzó con solo dos apasionados por la tecnología y el espacio. Jesús y Luishiño formaron el núcleo inicial del equipo, trabajando incansablemente para hacer realidad el primer Space Apps Challenge en Santa Cruz.</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-[#191B39] font-bold rounded-full h-8 w-8 flex items-center justify-center mr-4 flex-shrink-0" style={{ backgroundColor: '#E1F529' }}>2</div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Expansión (2025)</h3>
                <p className="text-[#707184]">El año 2025 marcó nuestro crecimiento. El equipo se expandió a seis miembros, con Ariane, Valeria, Susana y Nicolas uniéndose para fortalecer nuestras capacidades. Juntos organizamos un evento aún más grande y exitoso.</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-[#191B39] font-bold rounded-full h-8 w-8 flex items-center justify-center mr-4 flex-shrink-0" style={{ backgroundColor: '#E1F529' }}>3</div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Consolidación (2025)</h3>
                <p className="text-[#707184]">Actualmente somos un equipo de ocho miembros dedicados. Hemos refinido nuestro enfoque y mejorado nuestras habilidades. Wendy y Andrea se han unido recientemente, aportando nuevas energías y perspectivas.</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-[#191B39] font-bold rounded-full h-8 w-8 flex items-center justify-center mr-4 flex-shrink-0" style={{ backgroundColor: '#E1F529' }}>4</div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">El Futuro</h3>
                <p className="text-[#707184]">¡Te invitamos a unirte a nosotros en la próxima aventura! Space Apps es una experiencia única donde aprenderás, crearás y conectarás con apasionados del espacio y la tecnología. ¿Listo para el desafío?</p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button 
              onClick={scrollToMembers}
              className="px-5 py-2 bg-[#E1F529] hover:bg-[#c9dc12] text-[#191B39] font-medium rounded-lg transition-colors"
            >
              Volver a conocer al equipo
            </button>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default LeadsPage;
