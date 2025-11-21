import { useState, useRef } from "react";
import html2canvas from "html2canvas";

const Carts = () => {
  const [nombre, setNombre] = useState("");
  const [foto, setFoto] = useState<string | null>(null);
  const tarjetaRef = useRef<HTMLDivElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = async () => {
    if (tarjetaRef.current) {
      const canvas = await html2canvas(tarjetaRef.current, {
        backgroundColor: null,
        scale: 2,
        useCORS: true, // importante si usas imágenes externas
        logging: false,
      });

      const link = document.createElement("a");
      link.download = `${nombre || "credencial"}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
  };

  const handleShare = async () => {
    if (!tarjetaRef.current) return;

    const canvas = await html2canvas(tarjetaRef.current, {
      backgroundColor: null,
      scale: 2,
    });

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/png"),
    );

    if (!blob) return;

    const file = new File([blob], `${nombre || "credencial"}.png`, {
      type: "image/png",
    });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          title: "🚀 Mi credencial de Space Apps",
          text: `¡Nos vemos en la NASA Space Apps Challenge 2025! 🌌
Participa en: https://spaceappssantacruz.web.app/`,
          url: "https://spaceappssantacruz.web.app/",
          files: [file],
        });
      } catch (err) {
        console.error("Error al compartir:", err);
      }
    } else {
      alert(
        "Tu navegador no soporta compartir imágenes. Descarga la imagen y compártela manualmente.",
      );
    }
  };

  const shareOnSocial = (platform: string) => {
    const text = encodeURIComponent(
      `🚀 ¡Mira mi credencial para Space Apps Challenge 2025! 🌌\nNos vemos en la hackathon! #SpaceApps`,
    );
    const url = encodeURIComponent("https://spaceappssantacruz.web.app/");
    let shareUrl = "";

    switch (platform) {
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${text}`;
        break;
      case "whatsapp":
        shareUrl = `https://api.whatsapp.com/send?text=${text} ${url}`;
        break;
      case "instagram":
        alert(
          "Instagram no permite compartir directo desde navegador, sube tu imagen manualmente.",
        );
        return;
    }

    window.open(shareUrl, "_blank");
  };

  return (
    <div className="relative min-h-screen bg-[#15193B] text-white p-6 overflow-hidden">
      {/* Fondo SVG con nave y astronauta */}
      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="spaceGradient" cx="50%" cy="50%" r="75%">
            <stop offset="0%" stopColor="#0b0f33" />
            <stop offset="100%" stopColor="#060920" />
          </radialGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="5"
              floodColor="#e1f529"
              floodOpacity="0.7"
            />
          </filter>
        </defs>

        <rect width="1440" height="900" fill="url(#spaceGradient)" />

        {/* Estrellas */}
        {[...Array(40)].map((_, i) => (
          <circle
            key={i}
            cx={Math.random() * 1440}
            cy={Math.random() * 900}
            r={Math.random() * 1.3 + 0.2}
            fill="white"
            opacity={Math.random() * 0.8 + 0.2}
            style={{
              animation: `twinkle 3s infinite ease-in-out`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}

        {/* Nave espacial simple (estilo SVG) */}
        <g filter="url(#glow)" transform="translate(1200 150) scale(1)">
          <path
            d="M15 0 L20 10 L15 20 L10 10 Z"
            fill="#e1f529"
            stroke="#38bdf8"
            strokeWidth="1"
          />
          <circle cx="15" cy="10" r="3" fill="#38bdf8" />
          <path
            d="M10 10 L7 14 L5 15 L4 13 L2 16 L0 15 L2 12 L1 10 L4 9 L5 7 L7 7 Z"
            fill="#e1f529"
            opacity="0.4"
          />
        </g>

        {/* Astronauta minimalista */}
        <g
          transform="translate(300 600) scale(1.2)"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2"
        >
          {/* Casco */}
          <circle cx="20" cy="20" r="18" fill="#121744" />
          <circle cx="20" cy="20" r="10" fill="#38bdf8" opacity="0.3" />
          {/* Cuerpo */}
          <rect
            x="8"
            y="38"
            width="24"
            height="40"
            rx="8"
            ry="8"
            fill="#0b0f33"
          />
          {/* Brazos */}
          <line x1="8" y1="40" x2="0" y2="70" />
          <line x1="32" y1="40" x2="40" y2="70" />
          {/* Piernas */}
          <line x1="15" y1="78" x2="15" y2="95" />
          <line x1="25" y1="78" x2="25" y2="95" />
        </g>

        <style>{`
          @keyframes twinkle {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
          }
        `}</style>
      </svg>

      <div className="relative max-w-2xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 z-10">
        {/* Tarjeta mejorada */}
        <div
          ref={tarjetaRef}
          className="relative w-[300px] h-[480px] aspect-[1.59/1] mx-auto p-6 flex flex-col items-center justify-between
    rounded-3xl shadow-[0_10px_50px_rgba(0,0,0,0.7)] border border-[#e1f529]/30 overflow-hidden
    bg-gradient-to-br from-[#0b0f33] via-[#1c224f] to-[#121744] backdrop-blur-xl"
        >
          {/* Fondo decorativo con estrellas */}
          <div className="absolute inset-0 z-0">
            <div className="w-full h-full bg-[url('/fondo/Front_poleras_Leads.jpg')] bg-cover opacity-20"></div>
          </div>

          {/* Header */}
          <div className="text-center space-y-1 z-10">
            <p className="text-[10px] tracking-[0.2em] text-[#e1f529] uppercase font-semibold animate-pulse">
              Space Apps Challenge · 2025
            </p>
            <h2 className="text-2xl font-extrabold text-white tracking-wide drop-shadow-lg">
              Astronauta
            </h2>
            <p className="text-sm text-[#94a3b8] italic">
              Explorador oficial de ideas
            </p>
          </div>

          {/* Foto de perfil */}
          <div className="relative z-10">
            <div
              className="relative mx-auto w-28 sm:w-32 md:w-40 aspect-square
             rounded-full border-4 border-[#e1f529]
             shadow-[0_0_15px_#e1f52999] overflow-hidden bg-gray-300"
            >
              {foto ? (
                <img
                  src={foto}
                  alt="Foto de perfil"
                  className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-600 text-sm">
                  Foto
                </div>
              )}
            </div>

            {/* Aura animada */}
            <div className="absolute inset-0 rounded-full w-40 h-40 border-2 border-[#facc15]/50 animate-ping"></div>
          </div>

          {/* Nombre */}
          <div className="text-center z-10">
            <h2 className="text-lg font-bold text-white">
              {nombre || "Tu Nombre"}
            </h2>
          </div>

          {/* Footer con logo */}
          <div className="z-10 text-center">
            <img
              src="/logo/Logo_Horizontal.png"
              alt="NASA Logo"
              className="w-28 mx-auto drop-shadow-lg"
            />
            <p className="text-[11px] mt-2 text-[#cbd5e1]">
              Powered by NASA • Local Edition
            </p>
            <p className="text-[11px] mt-1 text-[#ffffff] font-medium">
              Santa Cruz - Bolivia
            </p>
          </div>
        </div>

        {/* Formulario */}
        <div className="bg-gradient-to-br from-[#1a1e3f] to-[#0b0f33] text-white rounded-2xl p-6 w-full max-w-md shadow-2xl border border-[#1E2148] backdrop-blur-md bg-opacity-90">
          <h2 className="text-2xl font-extrabold mb-6 text-center text-[#e1f529] tracking-wide drop-shadow-md">
            Personaliza tu Tarjeta
          </h2>
          <label className="block mb-4">
            <span className="text-sm font-medium text-[#cfd8dc]">Nombre</span>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              maxLength={30}
              className="w-full mt-1 px-4 py-2 rounded-md border border-[#2d2d91] bg-[#121744] text-white placeholder-[#7a8dbf] focus:ring-2 focus:ring-[#e1f529]"
              placeholder="Nombre completo"
            />
          </label>

          <label className="block mb-6">
            <span className="text-sm font-medium text-[#cfd8dc]">
              Sube tu Foto
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full mt-2 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#e1f529] file:text-black"
            />
          </label>

          {/* Botones */}
          <div className="flex gap-4 mb-4">
            <button
              onClick={handleDownload}
              className="flex-1 flex items-center justify-center gap-2 bg-[#e1f529] text-black font-semibold py-3 rounded-md hover:bg-[#d7e82f] transition"
            >
              <i className="bx bx-download text-lg"></i> Descargar
            </button>
            <button
              onClick={handleShare}
              className="flex-1 flex items-center justify-center gap-2 bg-[#38bdf8] text-black font-semibold py-3 rounded-md hover:bg-[#0ea5e9] transition"
            >
              <i className="bx bx-share-alt text-lg"></i> Compartir
            </button>
          </div>

          {/* Redes Sociales */}
          <div className="flex justify-center gap-6 text-3xl mt-4">
            <i
              className="bx bxl-twitter text-white cursor-pointer hover:text-[#e1f529] transition-colors"
              onClick={() => shareOnSocial("twitter")}
            ></i>
            <i
              className="bx bxl-facebook text-white cursor-pointer hover:text-[#e1f529] transition-colors"
              onClick={() => shareOnSocial("facebook")}
            ></i>
            <i
              className="bx bxl-linkedin text-white cursor-pointer hover:text-[#e1f529] transition-colors"
              onClick={() => shareOnSocial("linkedin")}
            ></i>
            <i
              className="bx bxl-whatsapp text-white cursor-pointer hover:text-[#e1f529] transition-colors"
              onClick={() => shareOnSocial("whatsapp")}
            ></i>
            <i
              className="bx bxl-instagram text-white cursor-pointer hover:text-[#e1f529] transition-colors"
              onClick={() => shareOnSocial("instagram")}
            ></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carts;
