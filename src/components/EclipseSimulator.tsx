/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Sun, Moon, Info, Thermometer, Compass, Star, Play, Pause, RotateCcw } from "lucide-react";
import { EclipseStage } from "../types";

const STAGES: EclipseStage[] = [
  {
    id: 1,
    phase: "Primer Contacto (C1) - Inicio Parcial",
    time: "19:30",
    sunAltitude: 16.2,
    coveragePercent: 0,
    phenomenon: "Muesca de Sombra",
    description: "La Luna comienza a morder el disco solar. No se aprecian cambios en la luz del día y se requiere el uso de filtros solares (gafas homologadas) para ver la silueta solar."
  },
  {
    id: 2,
    phase: "Fase Parcial Avanzada",
    time: "20:05",
    sunAltitude: 10.5,
    coveragePercent: 50,
    phenomenon: "Luz Plateada y Enfriamiento",
    description: "El sol queda reducido a una media luna brillante. La luz ambiente toma un matiz sepia o plateado frío. Las sombras se vuelven sumamente nítidas."
  },
  {
    id: 3,
    phase: "Segundo Contacto (C2) - Inicio Totalidad",
    time: "20:27:15",
    sunAltitude: 6.4,
    coveragePercent: 99.5,
    phenomenon: "Anillo de Diamantes y Perlas de Baily",
    description: "Últimos rayos de sol atraviesan los valles lunares creando destellos brillantes ('perlas de Baily'). Tras un destello colosal ('anillo de diamantes'), sobreviene la oscuridad."
  },
  {
    id: 4,
    phase: "Máximo del Eclipse Total",
    time: "20:28:05",
    sunAltitude: 6.3,
    coveragePercent: 100,
    phenomenon: "Corona Solar e Influjo Cósmico",
    description: "¡Oscuridad Total! El sol queda oculto 1min 41s en Asturias. Destaca el halo blanco perlado de la Corona Solar. Se hacen visibles Mercurio, Venus y estrellas en pleno día."
  },
  {
    id: 5,
    phase: "Tercer Contacto (C3) - Fin Totalidad",
    time: "20:28:56",
    sunAltitude: 6.1,
    coveragePercent: 99.5,
    phenomenon: "Efecto Diamante y Rebrote de Luz",
    description: "Reaparece el primer destello solar al otro lado del limbo lunar. La fase crítica de totalidad termina; debes volver a colocarte de inmediato tus gafas de eclipse."
  },
  {
    id: 6,
    phase: "Puesta de Sol Eclipsada (Ocaso)",
    time: "21:12",
    sunAltitude: 0,
    coveragePercent: 40,
    phenomenon: "Ocaso en Cuerno",
    description: "El sol se oculta bajo el horizonte oeste aún parcialmente eclipsado por la Luna, proyectando una de las puestas de sol más insólitas de la historia sobre Asturias."
  }
];

export default function EclipseSimulator() {
  const [timelineVal, setTimelineVal] = useState<number>(50); // slider value from 0 to 120 (100 is totality, 120 is sunset)
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playSpeed, setPlaySpeed] = useState<number>(200); // ms per step: 1000 (realtime-like scale), 200 (normal speed), 70 (fast speed)

  // Auto-play interval hook
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setTimelineVal((prev) => {
          if (prev >= 120) {
            setIsPlaying(false);
            return 120;
          }
          return prev + 1;
        });
      }, playSpeed);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playSpeed]);

  // Calculate specific variables based on timeline value
  // Let mapping represent:
  // 0 -> start of partial (C1)
  // 50 -> 50% partial
  // 99 -> just before totality (Diamante)
  // 100 -> TOTAL ECLIPSE
  // 101 -> just after totality
  // 110 -> partial post-eclipse
  // 120 -> Sunset
  
  // Calculate exact time based on 102 minutes total duration from 19:30 to 21:12
  const startMinutes = 19 * 60 + 30; // 19:30 is 1170 mins
  const totalDuration = 102; // minutes span
  const elapsedMinutes = Math.round((timelineVal / 120) * totalDuration);
  const currentTotalMinutes = startMinutes + elapsedMinutes;
  const curHourNum = Math.floor(currentTotalMinutes / 60);
  const curMinNum = currentTotalMinutes % 60;
  const curTime = `${curHourNum}:${curMinNum < 10 ? "0" + curMinNum : curMinNum}`;

  let coverage = 0;
  let stageName = "Fase Parcial";
  let curAlt = 16.2;
  let phenomenon = "Parcialidad";
  let textDesc = "";
  let tempDrop = 0;

  if (timelineVal < 90) {
    // Stage 1 to 2
    const ratio = timelineVal / 90;
    coverage = Math.round(ratio * 92);
    stageName = STAGES[1].phase;
    curAlt = parseFloat((16.2 - ratio * (16.2 - 10.5)).toFixed(1));
    phenomenon = STAGES[1].phenomenon;
    textDesc = STAGES[1].description;
    tempDrop = parseFloat((ratio * 1.5).toFixed(1));
  } else if (timelineVal < 100) {
    // Near totality (Baily's beads)
    const ratio = (timelineVal - 90) / 10;
    coverage = parseFloat((92 + ratio * 7.5).toFixed(1));
    stageName = STAGES[2].phase;
    curAlt = parseFloat((10.5 - ratio * (10.5 - 6.4)).toFixed(1));
    phenomenon = STAGES[2].phenomenon;
    textDesc = STAGES[2].description;
    tempDrop = parseFloat((1.5 + ratio * 1.2).toFixed(1));
  } else if (timelineVal === 100) {
    // Total stage
    coverage = 100;
    stageName = STAGES[3].phase;
    curAlt = 6.3;
    phenomenon = STAGES[3].phenomenon;
    textDesc = STAGES[3].description;
    tempDrop = 3.2;
  } else if (timelineVal < 110) {
    // Stage 5 - Fin totalidad
    const ratio = (timelineVal - 100) / 10;
    coverage = parseFloat((99.5 - ratio * 40).toFixed(1));
    stageName = STAGES[4].phase;
    curAlt = parseFloat((6.1 - ratio * 3).toFixed(1));
    phenomenon = STAGES[4].phenomenon;
    textDesc = STAGES[4].description;
    tempDrop = parseFloat((3.2 - ratio * 0.8).toFixed(1));
  } else {
    // Stage 6 - Sunset
    const ratio = (timelineVal - 110) / 10;
    coverage = Math.round(59.5 - ratio * 19.5);
    stageName = STAGES[5].phase;
    curAlt = parseFloat((3.1 - ratio * 3.1).toFixed(1));
    phenomenon = STAGES[5].phenomenon;
    textDesc = STAGES[5].description;
    tempDrop = parseFloat((2.4 - ratio * 1.4).toFixed(1));
  }

  // Get dynamic atmospheric sky gradient based on timeline value
  const getSkyBackground = () => {
    if (timelineVal === 100) {
      // Totality - Deep dark atmospheric crown
      return "radial-gradient(circle at 50% 50%, #15102a 0%, #030209 100%)";
    }
    if (timelineVal >= 110) {
      // Sunset phase
      const ratio = (timelineVal - 110) / 10;
      return `linear-gradient(to top, rgb(${150 - ratio * 90}, 50, 20) 0%, rgb(${30 - ratio * 20}, 20, ${60 - ratio * 40}) 100%)`;
    }
    if (timelineVal > 95) {
      // Crimson transition to totality
      const ratio = (timelineVal - 95) / 15;
      return `linear-gradient(to top, rgb(${100 - ratio * 80}, ${100 - ratio * 95}, 20) 0%, rgb(${20 - ratio * 15}, 20, 60) 100%)`;
    }
    // Partial phase golden hour atmosphere
    const ratio = timelineVal / 95;
    return `linear-gradient(to top, rgb(${200 - ratio * 100}, ${200 - ratio * 100}, ${150 - ratio * 130}) 0%, rgb(${47 - ratio * 27}, ${134 - ratio * 114}, ${206 - ratio * 146}) 100%)`;
  };

  // Set moon coordinates in percentage offset relative to sun center
  // Totality at 100 timeline is 0px off-center
  let offsetMoonX = 140; // fully un-eclipsed
  if (timelineVal <= 100) {
    offsetMoonX = Math.max(0, 140 - (timelineVal / 100) * 140);
  } else {
    offsetMoonX = -Math.min(100, (timelineVal - 100) * 5); // continues exiting
  }

  // Determine diamond ring & corona visibility
  const isCoronaVisible = timelineVal >= 98 && timelineVal <= 102;
  const isDiamondVisible = timelineVal === 99 || timelineVal === 101;

  const handleStageSelect = (stage: EclipseStage) => {
    if (stage.id === 1) setTimelineVal(0);
    else if (stage.id === 2) setTimelineVal(45);
    else if (stage.id === 3) setTimelineVal(98);
    else if (stage.id === 4) setTimelineVal(100);
    else if (stage.id === 5) setTimelineVal(101);
    else if (stage.id === 6) setTimelineVal(120);
  };

  return (
    <div id="eclipse-simulator" className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-800">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-sans font-bold text-slate-800 text-base flex items-center gap-2">
            <Sun className="w-5 h-5 text-amber-500 animate-spin-slow" />
            Simulador de Etapas e Impacto Ambiental
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Presiona el Reproductor o arrastra el deslizador para atestiguar los cambios en tiempo real.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full border border-slate-200 text-xs text-slate-600">
          <Info className="w-3.5 h-3.5 text-blue-500" />
          <span>Dirección de observación: OSO (285° Azimut)</span>
        </div>
      </div>

      {/* Simulator Dome Viewport */}
      <div 
        className="relative w-full h-[260px] sm:h-[300px] rounded-2xl overflow-hidden shadow-inner border border-slate-950 transition-all duration-700 flex flex-col justify-end p-4 select-none"
        style={{ background: getSkyBackground() }}
      >
        {/* Sky stars when total eclipse is achieved */}
        {timelineVal === 100 && (
          <div className="absolute inset-0 pointer-events-none transition-opacity duration-1000">
            <Star className="w-1.5 h-1.5 text-white/80 absolute top-10 left-[15%] animate-ping" />
            <Star className="w-1 h-1 text-white/40 absolute top-[40px] left-[70%]" />
            <Star className="w-2 h-2 text-white absolute top-20 left-[85%] animate-pulse" />
            <Star className="w-1 h-1 text-white/50 absolute top-[180px] left-[20%]" />
            <Star className="w-1.5 h-1.5 text-white absolute top-[220px] left-[75%]" />
            
            {/* Bright visible planets appearing near the eclipsed sun */}
            <div className="absolute top-[80px] left-[35%] flex flex-col items-center">
              <span className="w-2.5 h-2.5 bg-yellow-100 rounded-full shadow-lg shadow-white" />
              <span className="text-[10px] text-yellow-200 mt-1 font-semibold tracking-wider font-mono">Venus</span>
            </div>
            <div className="absolute top-[160px] left-[55%] flex flex-col items-center">
              <span className="w-2 h-2 bg-blue-100 rounded-full shadow-md shadow-white" />
              <span className="text-[10px] text-blue-200 mt-1 font-semibold tracking-wider font-mono">Mercurio</span>
            </div>
          </div>
        )}

        {/* Dynamic solar-eclipse system */}
        <div className="absolute left-[50%] top-[45%] translate-x-[-50%] translate-y-[-50%] flex items-center justify-center">
          
          {/* Glowing Corona during totality */}
          {isCoronaVisible && (
            <div className={`absolute w-44 h-44 rounded-full bg-white/25 filter blur-md animate-pulse transition-opacity duration-500 ${
              timelineVal === 100 ? "opacity-100" : "opacity-30"
            }`} />
          )}
          {isCoronaVisible && (
            <div className="absolute w-36 h-36 rounded-full border border-white/60 blur-sm scale-150 animate-pulse duration-4000" />
          )}

          {/* Active solar disc (Sun) */}
          <div className={`w-28 h-28 rounded-full border-2 border-amber-300 relative flex items-center justify-center transition-all duration-700 ${
            timelineVal === 100 ? "bg-slate-950 shadow-none border-white/50" : "bg-gradient-to-br from-amber-300 to-yellow-500 shadow-2xl shadow-yellow-500/50"
          }`}>
            {/* Solar flares */}
            {timelineVal === 100 && (
              <div className="absolute w-full h-full rounded-full border border-red-500 blur-xs scale-105 animate-ping opacity-60" />
            )}
          </div>

          {/* Moving Moon blocking the sun */}
          <div 
            className="absolute w-28 h-28 rounded-full bg-slate-950 transition-all duration-300"
            style={{ 
              transform: `translateX(${offsetMoonX}px)`,
              boxShadow: offsetMoonX === 0 ? "inset 0 0 12px rgba(255,255,255,0.2)" : "3px 3px 20px rgba(0,0,0,0.8)"
            }}
          />

          {/* Bailey's Beads / Diamond Ring light spark */}
          {isDiamondVisible && (
            <div className={`absolute w-6 h-6 bg-white rounded-full animate-ping filter blur-xs ${
              timelineVal === 99 ? "translate-x-[45px] translate-y-[-30px]" : "translate-x-[-45px] translate-y-[30px]"
            } bg-gradient-to-r from-yellow-100 to-white shadow-lg shadow-white`} />
          )}
        </div>

        {/* Local horizon overlay and metrics text */}
        <div className="relative z-10 w-full flex items-end justify-between border-t border-slate-700/30 pt-2 text-xs">
          <div className="flex flex-col gap-0.5">
            <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider">Altitud Solar</span>
            <div className="flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-mono text-slate-100 font-bold">{curAlt}° sobre el horizonte</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-0.5">
            <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider">Hora del simulador</span>
            <span className="font-mono font-bold text-amber-400 text-sm bg-slate-950/60 px-2.5 py-0.5 rounded-lg border border-slate-800">
              {curTime} h
            </span>
          </div>
        </div>
      </div>

      {/* Control Timeline Bar Slider */}
      <div className="mt-5 bg-slate-950/30 border border-slate-800/80 rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs mb-3">
          <span className="text-slate-400 uppercase font-bold text-[10px] tracking-wider">Cronología del Atardecer</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Paso automático:</span>
            <div className="flex bg-slate-900 border border-slate-850 p-0.5 rounded-lg">
              <button 
                onClick={() => setPlaySpeed(1000)}
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${playSpeed === 1000 ? "bg-amber-500 text-slate-950" : "text-slate-400"}`}
                title="Paso de un minuto por segundo"
              >
                1x
              </button>
              <button 
                onClick={() => setPlaySpeed(200)}
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${playSpeed === 200 ? "bg-amber-500 text-slate-950" : "text-slate-400"}`}
                title="Velocidad normal de simulación"
              >
                5x
              </button>
              <button 
                onClick={() => setPlaySpeed(70)}
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${playSpeed === 70 ? "bg-amber-500 text-slate-950" : "text-slate-400"}`}
                title="Avance rápido"
              >
                15x
              </button>
            </div>
          </div>
          <span className="text-amber-500 font-bold font-mono">{timelineVal === 100 ? "¡Ocultación del Sol 100%!" : `Ocultación: ${coverage}%`}</span>
        </div>

        {/* Play/Pause & reset + Slider row */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (timelineVal >= 120) {
                setTimelineVal(0);
              }
              setIsPlaying(!isPlaying);
            }}
            className={`p-2.5 rounded-xl transition flex items-center justify-center border shrink-0 ${
              isPlaying 
                ? "bg-rose-500/20 border-rose-500/40 text-rose-400 hover:bg-rose-500/30" 
                : "bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-600 font-bold"
            }`}
            title={isPlaying ? "Pausar simulación" : "Iniciar recorrido en tiempo real"}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          </button>

          <button
            onClick={() => {
              setTimelineVal(0);
              setIsPlaying(false);
            }}
            className="p-2.5 bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-600 rounded-xl transition shrink-0"
            title="Reiniciar reproducción al inicio"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono font-bold text-slate-500">19:30</span>
          <input 
            type="range"
            min="0"
            max="120"
            value={timelineVal}
            onChange={(e) => {
              setTimelineVal(Number(e.target.value));
              setIsPlaying(false); // pause on manual user dragging
            }}
            className="flex-1 accent-amber-500 h-2 bg-slate-850 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-slate-500">21:12</span>
        </div>

        {/* Micro environmental impact metrics */}
        <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2.5 text-xs text-slate-600">
            <Thermometer className="w-4 h-4 text-rose-500" />
            <span>Bajada térmica: <strong className="font-mono text-slate-800">-{tempDrop}°C</strong></span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-slate-600">
            <Moon className="w-4 h-4 text-amber-500" />
            <span>Fenómeno: <strong className="text-amber-600 font-semibold">{phenomenon}</strong></span>
          </div>
        </div>
      </div>

      {/* Active Stage Detail Description Card */}
      <div className="mt-5 bg-slate-50 border border-slate-150 rounded-2xl p-4.5">
        <h4 className="font-bold text-slate-800 text-sm">{stageName}</h4>
        <p className="text-xs text-slate-600 mt-2 leading-relaxed">{textDesc}</p>
      </div>

      {/* Manual Quick Milestone Jumps */}
      <div className="mt-5">
        <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3 border-b border-slate-100 pb-1">
          Atajos de Hitos Clave en Asturias
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {STAGES.map((stg) => (
            <button
               key={stg.id}
               onClick={() => handleStageSelect(stg)}
               className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-left text-xs transition flex flex-col justify-between h-14"
            >
              <div className="font-bold text-slate-800 truncate w-full">{stg.phase.split(" - ").pop()}</div>
              <div className="flex items-center justify-between w-full text-[10px] text-slate-500 mt-0.5">
                <span className="font-mono">{stg.time}h</span>
                <span className="text-amber-600 font-bold">{stg.coveragePercent}%</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
