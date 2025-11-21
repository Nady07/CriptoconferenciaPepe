import { useState, useEffect } from "react";

const petImages = [
  "../models/anai.jpg",
  "../models/anai2.png",
  "../models/anai3.jpg",
  "../models/anai4.jpg",
];

const SchedulePage = () => {
  const [showModal, setShowModal] = useState(false);
  const [showARScene, setShowARScene] = useState(false);
  const [scriptsLoaded, setScriptsLoaded] = useState(false);

  useEffect(() => {
    if (!scriptsLoaded) {
      const aframe = document.createElement("script");
      aframe.src = "https://aframe.io/releases/1.0.4/aframe.min.js";
      aframe.async = true;

      const arjs = document.createElement("script");
      arjs.src =
        "https://raw.githack.com/AR-js-org/AR.js/master/aframe/build/aframe-ar.js";
      arjs.async = true;

      const gestureDetector = document.createElement("script");
      gestureDetector.src = "/js/gesture-detector.js";
      gestureDetector.async = true;

      const gestureHandler = document.createElement("script");
      gestureHandler.src = "/js/gesture-handler.js";
      gestureHandler.async = true;

      arjs.onload = () => setScriptsLoaded(true);

      document.body.appendChild(aframe);
      document.body.appendChild(arjs);
      document.body.appendChild(gestureDetector);
      document.body.appendChild(gestureHandler);
    }
  }, [scriptsLoaded]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#0b0f33] to-[#050824] text-white p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Panel Historia */}
        <div className="p-8  flex flex-col space-y-6 relative overflow-hidden">
          <h1 className="text-3xl md:text-3xl font-extrabold text-[#e1f529] drop-shadow-xl text-center md:text-left">
            Conoce a Anaí 🚀
          </h1>
          <p className="text-[#cbd5e1] text-lg md:text-1xl">
            Anaí es nuestra mascota oficial de Space Apps Santa Cruz 🪐🌌. Una
            valiente tatú lista para explorar el universo y representar el
            espíritu innovador y curioso de nuestra comunidad.
          </p>
          <p className="text-[#94a3b8] text-md md:text-lg">
            Representa fuerza, agilidad y resiliencia para enfrentar desafíos,
            ya sea en la Tierra o en el espacio. 🌍🌠
          </p>
          <p className="text-[#94a3b8] text-md md:text-lg">
            ¡Acompáñanos a descubrir nuevas fronteras junto a Anaí! Nos vemos el{" "}
            <span className="font-semibold text-[#e1f529]">
              4 y 5 de Octubre
            </span>
            .
          </p>

          {/* Carrusel de imágenes */}
          <div className="flex space-x-4 overflow-x-auto py-2 scrollbar-thin scrollbar-thumb-[#e1f529]/60 scrollbar-track-[#121744]">
            {petImages.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`Anaí ${idx + 1}`}
                className="w-48 h-32 object-cover rounded-xl border-2 border-[#e1f529] shadow-lg flex-shrink-0 transform hover:scale-105 transition-transform duration-300"
              />
            ))}
          </div>
        </div>

        {/* Panel Modelo 3D */}
        <div className="bg-gradient-to-tr from-[#121744] to-[#1a1f4a] p-6 rounded-3xl shadow-2xl border-2 border-[#e1f529] flex flex-col items-center justify-center space-y-6">
          <div className="w-full sm:w-[340px] md:w-full max-w-md overflow-hidden">
            <model-viewer
              src="/models/anai.glb"
              alt="Anaí el Armadillo Astronauta"
              ar
              ar-modes="webxr scene-viewer quick-look"
              camera-controls
              auto-rotate
              environment-image="neutral"
              shadow-intensity="1"
              style={{
                width: "100%",
                height: "350px",
                maxHeight: "450px",
              }}
            ></model-viewer>
          </div>
          {/* <button
            onClick={() => setShowModal(true)}
            className="mt-3 w-full sm:w-auto bg-gradient-to-r from-[#e1f529] to-[#e1f529] text-[#0b0f33] font-extrabold py-3 px-6 rounded-full shadow-xl transform hover:scale-105 hover:brightness-125 transition-all duration-300"
          >
            Explorar en Realidad Aumentada
          </button> */}
        </div>
      </div>

      <br />

      {/* Sección de Video */}
      <div
        className="bg-gradient-to-tr from-[#121744] to-[#1a1f4a] p-10 rounded-3xl shadow-2xl 
                grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative overflow-hidden"
      >
        {/* Texto a la izquierda */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#e1f529] drop-shadow-md">
            Mira nuestro video
          </h2>
          <p className="text-white/80 text-lg leading-relaxed">
            Explora experiencias únicas, proyectos innovadores y tutoriales
            diseñados por nuestra comunidad.
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-[#e1f529]/20 text-[#e1f529] rounded-full text-sm">
              #Nasa
            </span>
            <span className="px-3 py-1 bg-[#e1f529]/20 text-[#e1f529] rounded-full text-sm">
              #Bolivia
            </span>
            <span className="px-3 py-1 bg-[#e1f529]/20 text-[#e1f529] rounded-full text-sm">
              #SantaCruz
            </span>
          </div>
          <br />
          <a
            href="https://www.instagram.com/p/DArP2GiuL1S/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
            target="_blank"
            rel="noopener noreferrer"
          >
            <button
              className="px-6 py-3 bg-[#e1f529] text-[#121744] font-semibold rounded-xl shadow-lg 
                     hover:scale-105 transition"
            >
              Ver más en Instagram →
            </button>
          </a>
        </div>

        {/* Video estilo celular */}
        <div
          className="mx-auto w-[220px] sm:w-[280px] md:w-[300px] lg:w-[350px] aspect-[9/16] 
                  rounded-3xl overflow-hidden border-2 border-[#e1f529] shadow-2xl"
        >
          <video controls className="w-full h-full object-cover">
            <source src="/video/modelo3d.mp4" type="video/mp4" />
            Tu navegador no soporta videos.
          </video>
        </div>
      </div>

      {/* Modal y AR.js igual que antes */}
      {showModal && !showARScene && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <div className="bg-[#0b0f33] p-6 rounded-2xl w-full max-w-md relative space-y-4">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-[#e1f529] font-bold text-xl"
            >
              ✕
            </button>
            <h2 className="text-[#e1f529] font-bold text-2xl text-center">
              Instrucciones AR
            </h2>
            <ol className="list-decimal list-inside text-[#cbd5e1] space-y-2">
              <li>Presiona "Continuar" para abrir la cámara.</li>
              <li>Permite acceso a la cámara de tu dispositivo.</li>
              <li>Apunta tu cámara a un marcador Hiro.</li>
            </ol>
            <button
              onClick={() => setShowARScene(true)}
              className="mt-4 bg-gradient-to-r from-[#e1f529] to-[#e1f529] text-[#0b0f33] font-extrabold py-3 px-6 rounded-full shadow-xl w-full"
            >
              Continuar
            </button>
          </div>
        </div>
      )}

      {showARScene && scriptsLoaded && (
        <div className="fixed inset-0 z-50 w-full h-full flex items-center justify-center">
          <button
            onClick={() => {
              setShowARScene(false);
              setShowModal(false);
            }}
            className="absolute top-5 right-5 z-50 bg-[#e1f529] text-[#0b0f33] font-bold px-4 py-2 rounded-lg shadow-lg"
          >
            ✕ Salir AR
          </button>

          <a-scene
            id="scene"
            embedded
            arjs="sourceType: webcam; debugUIEnabled: false;"
            renderer="logarithmicDepthBuffer: true;"
            vr-mode-ui="enabled: false"
            gesture-detector
            style={{
              width: "100%",
              height: "100vh",
              position: "relative",
            }}
          >
            <a-assets>
              <a-asset-item
                id="anaiModel"
                src="/models/anai.glb"
              ></a-asset-item>
            </a-assets>

            <a-marker
              preset="hiro"
              raycaster="objects: .clickable"
              emitevents="true"
            >
              <a-entity
                id="anaiEntity"
                gltf-model="#anaiModel"
                position="0 0 0"
                scale="0.03 0.03 0.03"
                rotation="0 180 0"
                class="clickable"
                gesture-handler
              ></a-entity>
            </a-marker>

            <a-entity camera></a-entity>
          </a-scene>
        </div>
      )}
    </div>
  );
};

export default SchedulePage;
