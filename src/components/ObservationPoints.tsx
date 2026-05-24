/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ObservationPoint } from "../types";
import { Compass, MapPin, Eye, Info, Navigation, Star } from "lucide-react";

const POINTS: ObservationPoint[] = [
  {
    name: "Mirador de San Roque",
    municipality: "Oviedo",
    distance: "10 km (14 min en coche)",
    description: "Mirador natural elevado con orientación limpia al Oeste-Noroeste sobre la cuenca del Nalón. Acceso por carretera asfaltada, dispone de un área espaciosa.",
    coordinates: { lat: 43.4116, lng: -5.9734 },
    highlight: "Comportamiento animal único en valles de montaña durante la umbra de la totalidad.",
    idealFor: "Amantes de la fotografía e inmersión en la naturaleza rural asturiana."
  },
  {
    name: "Alto del Naranco (Cima)",
    municipality: "Oviedo",
    distance: "8 km (12 min en coche)",
    description: "La cumbre astronómica de la comarca central asturiana. A 605 metros sobre el nivel del mar, ofrece vistas panorámicas sin ningún obstáculo físico hacia el horizonte del ocaso.",
    coordinates: { lat: 43.3792, lng: -5.8718 },
    highlight: "Vistas espectaculares de toda la cubeta central de Asturias rindiéndose a la sombra cósmica.",
    idealFor: "Población masiva y astrónomos con trípode y telescopio pesado."
  },
  {
    name: "Campos de Santullano",
    municipality: "Oviedo",
    distance: "1 km (Centro de Oviedo)",
    description: "Llanuras de pasto y campos amplios a pie de valle. Cuentan con amplias aperturas sin arboledas densas orientadas hacia el sector de puesta de sol.",
    coordinates: { lat: 43.4241, lng: -5.9682 },
    highlight: "Facilidad de acceso absoluto a pie o coche con horizontes amplios sin desniveles de montaña.",
    idealFor: "Familias con niños pequeños, observación cómoda y picnic."
  },
  {
    name: "Parque Polivalente de Llanera",
    municipality: "Posada de Llanera",
    distance: "6.5 km (8 min de Oviedo)",
    description: "Gran parque público abierto. Ofrece zonas amplias desprovistas de cableados y alumbrado, lo que minimizará la contaminación lumínica involuntaria de focos deportivos.",
    coordinates: { lat: 43.4411, lng: -5.8492 },
    highlight: "Infraestructuras perfectas del ayuntamiento para eventos comunitarios y reparto de gafas.",
    idealFor: "Estudiantes, grupos de aficionados y colectivos locales."
  },
  {
    name: "Mirador del Cabo de Peñas",
    municipality: "Gozón",
    distance: "29 km (30 min hacia el norte)",
    description: "El cabo más septentrional de Asturias. Ofrece imponentes acantilados sobre el mar Cantábrico planos hacia el Noroeste. Un entorno de película marina.",
    coordinates: { lat: 43.6548, lng: -5.8481 },
    highlight: "La sombra de la totalidad proyectándose a más de 3000 km/h sobre el océano aproximándose del noroeste.",
    idealFor: "Una experiencia sublime, mística, observando el mar ensombrecerse por completo."
  }
];

export default function ObservationPoints() {
  const [selectedPoint, setSelectedPoint] = useState<number>(0);

  const active = POINTS[selectedPoint];

  return (
    <div id="observation-points" className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-sans font-bold text-slate-800 text-base flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-500" />
            Enclaves de Observación Próximos en Oviedo
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Puntos ideales en Oviedo, Llanera y cercanías con horizonte libre mirando al oeste.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Points selector list */}
        <div className="lg:col-span-5 flex flex-col gap-2 max-h-[350px] overflow-y-auto pr-1">
          {POINTS.map((point, index) => (
            <button
              key={index}
              onClick={() => setSelectedPoint(index)}
              className={`w-full text-left p-3.5 rounded-2xl transition border flex items-center justify-between ${
                selectedPoint === index
                  ? "bg-blue-50/70 border-blue-300 shadow-sm text-slate-800"
                  : "bg-slate-50/70 border-slate-100 text-slate-600 hover:bg-slate-100 hover:border-slate-200"
              }`}
            >
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-slate-800">{point.name}</h4>
                <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-slate-500 mt-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <span>{point.municipality} • {point.distance}</span>
                </div>
              </div>
              <ChevronRightIcon className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                selectedPoint === index ? "translate-x-1 text-blue-500" : ""
              }`} />
            </button>
          ))}
        </div>

        {/* Detailed Spot Spot Card & Compass orientation */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-slate-50 border border-slate-150 rounded-2xl p-5">
          <div>
            <div className="flex items-center justify-between mb-3 border-b border-slate-200 pb-2">
              <span className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">{active.municipality}</span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Navigation className="w-3 h-3 text-slate-400" />
                GPS: {active.coordinates.lat.toFixed(4)}, {active.coordinates.lng.toFixed(4)}
              </span>
            </div>

            <h4 className="font-sans font-bold text-base text-slate-800">{active.name}</h4>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">{active.description}</p>

            <div className="mt-4 gap-3 grid grid-cols-1 sm:grid-cols-2">
              <div className="bg-white rounded-xl p-3 border border-slate-200">
                <span className="text-[10px] text-amber-600 uppercase tracking-wider font-bold block">Aspecto Singular</span>
                <span className="text-[11px] text-slate-600 block mt-1 leading-normal">{active.highlight}</span>
              </div>
              <div className="bg-white rounded-xl p-3 border border-slate-200">
                <span className="text-[10px] text-blue-600 uppercase tracking-wider font-bold block">Recomendado Para</span>
                <span className="text-[11px] text-slate-600 block mt-1 leading-normal">{active.idealFor}</span>
              </div>
            </div>
          </div>

          {/* Interactive Asturian Horizon Direction Visualizer */}
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-4 bg-white border border-slate-150 p-3 rounded-xl">
            <div className="relative w-20 h-20 rounded-full border border-slate-200 bg-slate-50 flex items-center justify-center font-mono text-[9px] text-slate-400 select-none shrink-0">
              <span className="absolute top-1 text-slate-500">N</span>
              <span className="absolute bottom-1 text-slate-500">S</span>
              <span className="absolute left-1 text-slate-500">O</span>
              <span className="absolute right-1 text-slate-500">E</span>
              {/* Compass Needle pointing at 285 degrees (WNW) */}
              <div 
                className="absolute w-12 h-1 bg-gradient-to-r from-rose-500 to-slate-400 rounded-full transition-transform duration-700" 
                style={{ transform: "rotate(-75deg)" }} // 285 degrees azimuth is roughly -75 deg on a compass grid
              />
              <div className="w-2 h-2 rounded-full bg-slate-200 border border-slate-300 z-10" />
              <div className="absolute top-[20%] left-[20%] text-[8px] font-bold text-rose-600 border border-rose-200 bg-rose-50 px-1 py-0.2 rounded">WNW (285°)</div>
            </div>
            
            <div className="text-xs">
              <div className="font-bold text-slate-800 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-rose-500" />
                Orientación Solar Obligatoria
              </div>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                Mira hacia la dirección <strong>Oeste-Noroeste (285° Azimut)</strong>. El eclipse culminará a tan solo <strong>6.3° de altitud</strong> (el ancho de unos 3 dedos con el brazo estirado sobre el horizonte). Evita montañas altas orientadas al oeste.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Inline helper for right arrow chevron icon
function ChevronRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );
}
