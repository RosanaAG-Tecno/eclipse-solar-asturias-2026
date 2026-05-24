/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Orbit, Compass, Sparkles, Map, ShieldAlert, Star } from "lucide-react";
import CountdownWidget from "./components/CountdownWidget";
import WeatherWidget from "./components/WeatherWidget";
import EclipseSimulator from "./components/EclipseSimulator";
import ObservationPoints from "./components/ObservationPoints";
import SafetyMeasures from "./components/SafetyMeasures";
import NewsAndChat from "./components/NewsAndChat";
import EclipseQuiz from "./components/EclipseQuiz";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-200 bg-radial-at-t from-slate-100 via-slate-200 to-slate-300 text-slate-800 selection:bg-amber-100 selection:text-amber-800">
      
      {/* Upper ambient glow with warm sunset tones */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-36 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        
        {/* Decorative tiny stars floating banner */}
        <div className="flex items-center justify-between px-4 py-2 bg-white border border-slate-200/80 rounded-2xl shadow-sm">
          <div className="flex items-center gap-2 text-xs text-slate-600 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
            <span className="font-semibold tracking-wide text-slate-705">EVENTO CÓSMICO: 12 de Agosto de 2026</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-450 font-mono">
            <span>AZIMUT: 285° (Oeste-Noroeste)</span>
            <span className="text-slate-300">•</span>
            <span>ALTITUD SOLAR: 6.3°</span>
          </div>
        </div>

        {/* Brand App Header */}
        <header className="text-center sm:text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200/70 pb-6">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-amber-600 font-bold uppercase tracking-widest text-xs mb-1.5">
              <Orbit className="w-4 h-4 text-amber-500 animate-spin-slow" />
              <span>Fenómeno Astronómico Excepcional</span>
            </div>
            <h1 className="font-sans font-black tracking-tight text-3xl sm:text-4xl text-slate-800 uppercase">
              Asturias bajo el eclipse
            </h1>
            <p className="text-xs sm:text-sm text-slate-650 mt-1 max-w-2xl font-normal leading-relaxed">
              Guía científica interactiva y observador del eclipse solar total para{" "}
              <strong className="text-slate-900 font-semibold">Oviedo</strong> y valles colindantes. Páginas oficiales y chatbot científico.
            </p>
          </div>

          {/* Quick Stats Badge details */}
          <div className="flex items-center gap-3 justify-center self-center sm:self-auto bg-white border border-slate-200 rounded-2xl p-3 shadow-sm shrink-0">
            <div className="relative w-10 h-10 rounded-full border border-slate-200 bg-slate-50 flex items-center justify-center font-bold text-slate-800 text-sm select-none">
              1m
              <span className="text-[10px] text-slate-500 font-light">41s</span>
            </div>
            <div className="text-left">
              <span className="text-[10px] text-slate-450 uppercase font-bold tracking-wider block">Duración Totallidad</span>
              <span className="text-[11px] font-semibold text-amber-600 block">Máxima Oscuridad de Día</span>
            </div>
          </div>
        </header>

        {/* Section 1: Dashboard Core Controls - Countdown, Weather and Simulation */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Block: Telemetry and Weather */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <CountdownWidget />
            <WeatherWidget />
          </div>

          {/* Right Block: Interactive Celestial Simulator */}
          <div className="lg:col-span-7">
            <EclipseSimulator />
          </div>

        </section>

        {/* Section 2: Local Viewing Locations (Las Regueras 33429 core) */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1 px-2.5 bg-blue-50 border border-blue-200 text-blue-600 rounded-lg text-xs font-bold font-mono">
              01
            </div>
            <h2 className="font-sans font-extrabold text-slate-800 uppercase tracking-tight text-base sm:text-lg">
              ¿Desde dónde verlo? Mapeo de Enclaves Locales
            </h2>
          </div>
          <ObservationPoints />
        </section>

        {/* Section 3: Safety guidelines Shield */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1 px-2.5 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-lg text-xs font-bold font-mono">
              02
            </div>
            <h2 className="font-sans font-extrabold text-slate-800 uppercase tracking-tight text-base sm:text-lg">
              Protección Médica y Autodiagnóstico Ocular
            </h2>
          </div>
          <SafetyMeasures />
        </section>

        {/* Section 4: News Feed and IA Grounded chatbot */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1 px-2.5 bg-amber-50 border border-amber-200 text-amber-600 rounded-lg text-xs font-bold font-mono">
              03
            </div>
            <h2 className="font-sans font-extrabold text-slate-800 uppercase tracking-tight text-base sm:text-lg">
              Prensa y Consultoría Inteligente con el Observatorio
            </h2>
          </div>
          <NewsAndChat />
        </section>

        {/* Section 5: Concurso Interactivo */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1 px-2.5 bg-purple-50 border border-purple-200 text-purple-600 rounded-lg text-xs font-bold font-mono">
              04
            </div>
            <h2 className="font-sans font-extrabold text-slate-800 uppercase tracking-tight text-base sm:text-lg">
              Concurso de Conocimiento: ¿Qué sabes del eclipse?
            </h2>
          </div>
          <EclipseQuiz />
        </section>

        {/* Creative footer */}
        <footer className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-mono">
            Física de la Umbra • Oviedo, Asturias, España
          </p>
          <div className="flex items-center gap-2 justify-center text-[10px] text-slate-400">
            <span>No exponer a radiación solar sin lentes homologadas ISO 12312-2</span>
            <span>•</span>
            <span>Astrophotography Asturias 2026</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
