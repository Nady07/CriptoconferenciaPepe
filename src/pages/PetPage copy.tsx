import { useState, useEffect } from "react";

const PetPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [showARScene, setShowARScene] = useState(false);
  const [scriptsLoaded, setScriptsLoaded] = useState(false);

  // Cargar scripts A-Frame y AR.js dinámicamente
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

      // Cuando AR.js esté cargado, permitimos renderizar la escena AR
      arjs.onload = () => setScriptsLoaded(true);

      document.body.appendChild(aframe);
      document.body.appendChild(arjs);
      document.body.appendChild(gestureDetector);
      document.body.appendChild(gestureHandler);
    }
  }, [scriptsLoaded]);

  return (
    <div className="min-h-screen w-full bg-[#0b0f33] text-white flex flex-col md:flex-row items-center justify-center p-6 gap-6">
      {/* Parte izquierda: Historia */}
      <div className="max-w-xl mx-automd:w-1/2 flex flex-col justify-center space-y-6 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold text-[#e1f529] drop-shadow-lg">
          Conoce a Anaí, nuestra embajadora espacial
        </h1>
        <p className="text-[#cbd5e1] text-lg md:text-xl">
          Anaí es nuestra mascota oficial de Space Apps Santa Cruz 🪐🌌. Una
          valiente tatú lista para explorar el universo y representar el
          espíritu innovador y curioso de nuestra comunidad.
        </p>
        <p className="text-[#94a3b8] text-md md:text-lg">
          El tatú simboliza la fuerza, agilidad y resiliencia que necesitamos
          para enfrentar desafíos, ya sea en la Tierra o en el espacio. 🌍🌠
        </p>
        <p className="text-[#94a3b8] text-md md:text-lg">
          ¡Acompáñanos a descubrir nuevas fronteras junto a Anaí y todos los
          apasionados por la ciencia y la tecnología! Nos vemos el{" "}
          <span className="font-semibold text-[#facc15]">5 y 6 de Octubre</span>
          .
        </p>
      </div>

      {/* Parte derecha: Modelo 3D y botón AR optimizado para móviles */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center px-4 md:px-0">
        <div className="w-full sm:w-[350px] md:w-full max-w-md rounded-2xl shadow-xl border-2 border-[#e1f529] overflow-hidden relative">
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
              height: "300px",
              maxHeight: "400px",
            }}
          ></model-viewer>
        </div>
        {/* 
  <h2 className="text-[#e1f529] font-bold text-xl mt-4 text-center">
    Ver a Anaí
  </h2> */}
        {/* <button
    onClick={() => setShowModal(true)}
    className="mt-3 w-full sm:w-auto bg-gradient-to-r from-[#e1f529] to-[#facc15] text-[#0b0f33] font-extrabold py-3 px-6 rounded-full shadow-xl transform hover:scale-105 transition-transform duration-300"
  >
    Explorar en Realidad Aumentada
  </button> */}
      </div>

      {/* Modal de instrucciones */}
      {showModal && !showARScene && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <div className="bg-[#0b0f33] p-6 rounded-2xl w-full max-w-md relative space-y-4">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-[#facc15] font-bold text-xl"
            >
              ✕
            </button>
            <h2 className="text-[#e1f529] font-bold text-2xl text-center">
              Instrucciones para Realodad Aumentada
            </h2>
            <ol className="list-decimal list-inside text-[#cbd5e1] space-y-2">
              <li>Presiona "Continuar" para abrir la cámara.</li>
              <li>Permite acceso a la cámara de tu dispositivo.</li>
              <li>Apunta tu cámara a un marcador Hiro.</li>
            </ol>
            <button
              onClick={() => setShowARScene(true)}
              className="mt-4 bg-gradient-to-r from-[#e1f529] to-[#facc15] text-[#0b0f33] font-extrabold py-3 px-6 rounded-full shadow-xl w-full"
            >
              Continuar
            </button>
          </div>
        </div>
      )}

      {/* Escena AR.js en un "modal" transparente */}
      {showARScene && scriptsLoaded && (
        <div className="fixed inset-0 z-50 w-full h-full flex items-center justify-center">
          {/* Botón salir AR */}
          <button
            onClick={() => {
              setShowARScene(false);
              setShowModal(false);
            }}
            className="absolute top-5 right-5 z-50 bg-[#e1f529] text-[#0b0f33] font-bold px-4 py-2 rounded-lg shadow-lg"
          >
            ✕ Salir AR
          </button>

          {/* Escena AR */}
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

export default PetPage;
