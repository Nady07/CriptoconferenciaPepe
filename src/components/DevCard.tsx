import { useState, useEffect } from "react";
import { Dev } from "../types.ts";

const DevCard = ({ dev }: { dev: Dev }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = dev.fotografia;
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageLoaded(false);
  }, [dev.fotografia]);

  // const handleSeeDetails = useCallback(() => {
  //   window.location.href = `/dev/${dev.id}`;
  // }, [dev.id]);

  return (
    <div className="w-full max-w-xs mx-auto relative overflow-hidden rounded-2xl p-6 border border-[#1a2661] bg-[#1A1E49] shadow-lg duration-300">

      {/* Fondo dinámico: estrellas, planetas y nave */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Estrellas brillantes */}
          {[...Array(50)].map((_, i) => (
            <circle
              key={i}
              cx={Math.random() * 512}
              cy={Math.random() * 512}
              r={Math.random() * 1.5 + 0.5}
              fill="#E1F529"
              opacity={Math.random() * 0.8 + 0.2}
            />
          ))}


          {/* Pequeña nave */}
          <polygon
            className="animate-fly"
            points="0,0 10,5 0,10"
            fill="#E1F529"
            transform="translate(50 400) scale(2)"
          />
        </svg>
      </div>

      {/* Contenido principal */}
      <div className="relative flex flex-col items-center text-white z-10">
        {/* Foto con glow tipo tripulante */}
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#E1F529]">
          {!imageLoaded ? (
            <div className="w-full h-full bg-gray-700 animate-pulse rounded-full" />
          ) : (
            <img
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              src={dev.fotografia}
              alt={dev.nombre_completo || "Foto de perfil"}
            />
          )}
        </div>

        {/* Nombre estilo cómic */}
        <h5 className="text-lg font-bold mt-3 text-center text-[#E1F529] drop-shadow-lg tracking-wider">
          {dev.nombre_completo
            .split(" ")
            .slice(0, 3)
            .join(" ")
            .toLowerCase()
            .replace(/\b\w/g, (c) => c.toUpperCase())}
        </h5>

        <span className="text-sm text-blue-300">{dev.ocupacion_actual}</span>

        {/* Descripción tipo historieta */}
        <p className="text-sm text-gray-300 mt-3 text-center px-3 leading-relaxed line-clamp-3 border-l-2 border-[#E1F529] pl-2 italic">
          {dev.sobre_ti}
        </p>
      </div>

      {/* Skills como insignias flotantes */}
      <div className="mt-4 w-full z-10 relative">
        <h6 className="text-xs font-semibold text-[#E1F529]">Skills:</h6>
        <div className="flex flex-wrap gap-2 mt-2">
          {dev.herramientas_tecnologias.slice(0, 3).map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs font-medium text-white bg-[#1a2661] hover:bg-[#2a3b8f] rounded-md transition shadow-md hover:shadow-[0_0_10px_#E1F529]"
            >
              {tech}
            </span>
          ))}
          {dev.herramientas_tecnologias.length > 3 && (
            <span className="px-2 py-1 text-xs font-medium text-black bg-[#E1F529] rounded-md shadow-md">
              +{dev.herramientas_tecnologias.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Redes sociales tipo cómic */}
      <div className="mt-4 flex justify-center gap-4 text-lg z-10 relative">
        {dev.links.linkedin && (
          <a
            href={dev.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:scale-125 hover:text-blue-300 transition"
          >
            <i className="bx bxl-linkedin"></i>
          </a>
        )}
        {dev.links.instagram && (
          <a
            href={dev.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-500 hover:scale-125 hover:text-pink-400 transition"
          >
            <i className="bx bxl-instagram"></i>
          </a>
        )}
        {dev.links.facebook && (
          <a
            href={dev.links.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:scale-125 hover:text-blue-400 transition"
          >
            <i className="bx bxl-facebook"></i>
          </a>
        )}
        {dev.links.x && (
          <a
            href={dev.links.x}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:scale-125 hover:text-gray-200 transition"
          >
            <i className="bx bxl-twitter"></i>
          </a>
        )}
      </div>

      {/* Botón futurista */}
      {/* <button
        onClick={handleSeeDetails}
        className="mt-5 w-full py-2 bg-[#E1F529] text-[#08103F] font-bold rounded-lg shadow-md  hover:scale-[1.02] transition duration-300 tracking-wider"
      >
        Ver Más
      </button> */}

      {/* Animaciones CSS */}
      <style>
        {`
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin-slow { animation: spin-slow 20s linear infinite; }

          @keyframes fly {
            0% { transform: translate(0,0) rotate(0deg); }
            50% { transform: translate(30px,-20px) rotate(20deg); }
            100% { transform: translate(0,0) rotate(0deg); }
          }
          .animate-fly { animation: fly 5s ease-in-out infinite; }
        `}
      </style>
    </div>
  );
};

export default DevCard;
