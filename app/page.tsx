"use client";

import { useState, useMemo, useEffect } from "react";

export default function ValentinePage() {
  const [yesSize, setYesSize] = useState(1);
  const [showCelebration, setShowCelebration] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stars = useMemo(
    () =>
      [...Array(40)].map(() => ({
        width: Math.random() * 2 + 1,
        height: Math.random() * 2 + 1,
        top: Math.random() * 100,
        left: Math.random() * 100,
        animationDelay: Math.random() * 2,
        animationDuration: Math.random() * 4 + 3,
      })),
    [],
  );

  const handleNoClick = () => {
    setYesSize((prev) => prev + 0.3);
  };

  const handleYesClick = () => {
    setShowCelebration(true);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Textura de fondo oscura */}
      <div className="absolute inset-0 bg-linear-to-br from-gray-900 via-black to-gray-900 opacity-90"></div>

      {/* Estrellas sutiles */}
      <div className="absolute inset-0 overflow-hidden">
        {mounted &&
          stars.map((star, i) => (
            <div
              key={i}
              className="absolute bg-pink-400 rounded-full animate-pulse opacity-40"
              style={{
                width: star.width + "px",
                height: star.height + "px",
                top: star.top + "%",
                left: star.left + "%",
                animationDelay: star.animationDelay + "s",
                animationDuration: star.animationDuration + "s",
              }}
            />
          ))}
      </div>

      {/* Sombras de gatos en el fondo */}
      <div className="absolute top-20 left-10 text-9xl opacity-5 transform -rotate-12">
        🐈‍⬛
      </div>
      <div className="absolute bottom-20 right-10 text-9xl opacity-5 transform rotate-12">
        🐈‍⬛
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 max-w-2xl w-full">
        {!showCelebration ? (
          <div className="bg-gray-900 bg-opacity-80 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-pink-600 relative">
            {/* Brillo sutil en los bordes */}
            <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-pink-600 via-transparent to-purple-600 opacity-20 pointer-events-none"></div>

            {/* Gato negro decorativo */}
            <div className="text-center mb-6 relative z-10">
              <div className="text-8xl mb-4 animate-bounce filter drop-shadow-lg">
                🐈‍⬛
              </div>
              <div className="flex justify-center gap-8 mb-6">
                <span className="text-5xl animate-pulse">💕</span>
                <span
                  className="text-5xl animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                >
                  ✨
                </span>
              </div>
            </div>

            {/* Pregunta principal */}
            <h1
              className="text-4xl md:text-5xl font-bold text-center mb-8 bg-linear-to-br from-pink-400 to-rose-500 bg-clip-text text-transparent relative z-10"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Sofía, ¿serías mi cita de San Valentín? 💖
            </h1>

            {/* Botones */}
            <div className="flex flex-col items-center gap-6 mt-12 relative z-10">
              <button
                onClick={handleYesClick}
                className="bg-linear-to-br from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold rounded-full shadow-lg shadow-pink-900 hover:shadow-xl hover:shadow-pink-800 transition-all duration-300 transform hover:scale-105"
                style={{
                  fontSize: `${yesSize}rem`,
                  padding: `${yesSize * 0.75}rem ${yesSize * 2}rem`,
                }}
              >
                ¡Sí! 😻
              </button>

              <button
                onClick={handleNoClick}
                className="bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-gray-300 font-semibold py-3 px-8 rounded-full shadow-lg border border-gray-700 transition-all duration-300"
              >
                No 😿
              </button>
            </div>

            {/* Mensaje sutil */}
            <p className="text-center text-pink-400 mt-8 text-sm italic relative z-10">
              (Los gatitos negros traen buena suerte... especialmente en San
              Valentín 🐾)
            </p>
          </div>
        ) : (
          <div className="bg-gray-900 bg-opacity-90 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-pink-600 text-center relative">
            {/* Efecto de brillo */}
            <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-pink-600 via-purple-600 to-rose-600 opacity-20 animate-pulse pointer-events-none"></div>

            <div className="relative z-10">
              <div className="text-6xl mb-6">🐈‍⬛💝🐈‍⬛</div>
              <h2
                className="text-5xl md:text-6xl font-bold bg-linear-to-br from-pink-400 to-rose-400 bg-clip-text text-transparent mb-6"
                style={{ fontFamily: "Georgia, serif" }}
              >
                SSIII 😻
              </h2>
              <p className="text-2xl md:text-3xl text-pink-300 mb-4">
                ¡Sabía que dirías que sí!
              </p>
              <p className="text-xl text-pink-400">
                Nos veremos el Sábado 14 de Febrero a las 17:00 horas en el
                café, te amo mucho Sofi 💕✨
              </p>
              <div className="mt-8 flex justify-center gap-4 text-6xl">
                <span className="animate-bounce">🎉</span>
                <span
                  className="animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                >
                  💖
                </span>
                <span
                  className="animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                >
                  🎉
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Huellas de gato flotantes oscuras */}
      <div className="absolute bottom-10 left-10 text-6xl opacity-20 animate-pulse">
        🐾
      </div>
      <div
        className="absolute top-20 right-20 text-5xl opacity-20 animate-pulse"
        style={{ animationDelay: "1s" }}
      >
        🐾
      </div>
      <div
        className="absolute top-40 left-1/4 text-4xl opacity-15 animate-pulse"
        style={{ animationDelay: "2s" }}
      >
        🐾
      </div>
    </div>
  );
}
