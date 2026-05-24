/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Clock, Timer, Sparkles } from "lucide-react";

interface CountdownWidgetProps {
  onStageChange?: (stage: string) => void;
}

export default function CountdownWidget({ onStageChange }: CountdownWidgetProps) {
  // Target timestamps in Local Time (Europe/Madrid / Asturias)
  // August 12, 2026 is CEST (UTC+2)
  // Partial Eclipse Start: 2026-08-12T19:30:00 (Spain local)
  // Totality Start: 2026-08-12T20:27:15 (Spain local)
  const targetDate = new Date("2026-08-12T19:30:00").getTime();
  const totalityDate = new Date("2026-08-12T20:27:15").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [activeTarget, setActiveTarget] = useState<"partial" | "totality" | "ended">("partial");

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      let diff = targetDate - now;
      let currentTarget: "partial" | "totality" | "ended" = "partial";

      if (diff <= 0) {
        // If partial has started, count down to totality!
        diff = totalityDate - now;
        currentTarget = "totality";

        if (diff <= 0) {
          currentTarget = "ended";
          diff = 0;
        }
      }

      setActiveTarget(currentTarget);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [targetDate, totalityDate]);

  const padZero = (num: number) => String(num).padStart(2, "0");

  return (
    <div id="countdown-widget" className="relative overflow-hidden bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-800">
      {/* Background radial highlight */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />
      <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl" />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 text-amber-600 rounded-xl border border-amber-500/20">
            <Timer className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-sans font-bold tracking-wide text-slate-800 uppercase text-xs">
              {activeTarget === "partial" && "Cuenta atrás para el eclipse parcial"}
              {activeTarget === "totality" && "¡Eclipse Parcial activo! Cuenta atrás para la totalidad"}
              {activeTarget === "ended" && "Eclipse Solar - 12 de Agosto de 2026"}
            </h3>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">
              {activeTarget === "partial" && "Inicio: 12 ago 2026 • 19:30 h"}
              {activeTarget === "totality" && "Totality Peak: 12 ago 2026 • 20:28 h"}
              {activeTarget === "ended" && "El gran eclipse ha finalizado o está aconteciendo"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-center px-3 py-1 bg-slate-100 rounded-full border border-slate-200 text-xs">
          <Clock className="w-3.5 h-3.5 text-blue-600" />
          <span className="font-mono text-slate-600 font-medium">Hora Local: Asturias, España</span>
        </div>
      </div>

      {activeTarget !== "ended" ? (
        <div className="grid grid-cols-4 gap-3 sm:gap-4 md:gap-5 text-center">
          <div className="bg-slate-50 rounded-2xl p-3 border border-slate-150">
            <div className="font-mono text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-amber-600">
              {padZero(timeLeft.days)}
            </div>
            <div className="text-[10px] sm:text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider">
              Días
            </div>
          </div>
          <div className="bg-slate-50 rounded-2xl p-3 border border-slate-150">
            <div className="font-mono text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-800">
              {padZero(timeLeft.hours)}
            </div>
            <div className="text-[10px] sm:text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider">
              Horas
            </div>
          </div>
          <div className="bg-slate-50 rounded-2xl p-3 border border-slate-150">
            <div className="font-mono text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-800">
              {padZero(timeLeft.minutes)}
            </div>
            <div className="text-[10px] sm:text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider">
              Minutos
            </div>
          </div>
          <div className="bg-slate-50 rounded-2xl p-3 border border-slate-150">
            <div className="font-mono text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-blue-600 animate-pulse">
              {padZero(timeLeft.seconds)}
            </div>
            <div className="text-[10px] sm:text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider">
              Segundos
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-6 text-center">
          <Sparkles className="w-12 h-12 text-amber-500 mb-3 animate-spin duration-3000" />
          <h4 className="font-sans font-bold text-lg text-amber-600">¡EL ECLIPSE HA COMENZADO EN ASTURIAS!</h4>
          <p className="text-sm text-slate-600 max-w-md mt-1">
            Revisa el simulador interactivo para comprender las etapas correspondientes a este momento histórico único desde Oviedo.
          </p>
        </div>
      )}

      <div className="mt-4 flex items-center gap-2 justify-center text-[11px] text-slate-400">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        <span>Sincronizado astronómicamente con los horarios del IGN (Instituto Geográfico Nacional)</span>
      </div>
    </div>
  );
}
