/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Wind, Thermometer, RefreshCw, CloudSun, Eye } from "lucide-react";
import { WeatherForecast } from "../types";

const simulatedWeather: WeatherForecast = {
  temperature: 21.6,
  temperatureDrop: 3.2,
  humidity: 74,
  cloudCover: 18,
  windSpeed: 9,
  windDirection: "Oeste-Noroeste",
  seeingQuality: "Excelente",
  hourly: [
    {
      time: "18:30",
      description: "Cielo parcialmente despejado. Inicio de preparación de observación.",
      clouds: 22,
      temp: 23.1,
    },
    {
      time: "19:30",
      description: "Inicio aproximado del eclipse parcial. Luz ambiental normal.",
      clouds: 20,
      temp: 22.4,
    },
    {
      time: "20:13",
      description: "Fase parcial avanzada. Descenso progresivo de luminosidad.",
      clouds: 18,
      temp: 21.6,
    },
    {
      time: "20:27",
      description: "Totalidad. Máxima oscuridad diurna y bajada térmica apreciable.",
      clouds: 15,
      temp: 18.4,
    },
    {
      time: "20:29",
      description: "Final de la totalidad. Es obligatorio volver a proteger la vista.",
      clouds: 16,
      temp: 18.6,
    },
    {
      time: "21:12",
      description: "Final de la fase parcial. Recuperación progresiva de luz y temperatura.",
      clouds: 20,
      temp: 20.1,
    },
  ],
};

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherForecast>(simulatedWeather);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [loading, setLoading] = useState<boolean>(false);

  const refreshSimulation = () => {
    setLoading(true);

    setTimeout(() => {
      const variation = Math.random();

      const updatedWeather: WeatherForecast = {
        ...simulatedWeather,
        temperature: Number((21.2 + variation * 1.2).toFixed(1)),
        humidity: Math.round(70 + variation * 8),
        cloudCover: Math.round(14 + variation * 12),
        windSpeed: Math.round(7 + variation * 5),
        hourly: simulatedWeather.hourly.map((item, index) => ({
          ...item,
          clouds: Math.max(8, Math.round(item.clouds + variation * 4 - 2)),
          temp: Number((item.temp + variation * 0.4 - 0.2).toFixed(1)),
        })),
      };

      setWeather(updatedWeather);
      setLastUpdated(new Date());
      setLoading(false);
    }, 600);
  };

  const getCloudAdvisory = (clouds: number) => {
    if (clouds <= 10) {
      return {
        label: "Cielo prístino",
        desc: "Visibilidad excelente. Las condiciones serían muy favorables para la observación.",
      };
    }

    if (clouds <= 25) {
      return {
        label: "Muy despejado",
        desc: "Nubes menores dispersas. No deberían impedir la observación del eclipse.",
      };
    }

    if (clouds <= 45) {
      return {
        label: "Nubes pasajeras",
        desc: "Podría haber nubes finas. Conviene elegir un punto de observación con horizonte oeste-noroeste despejado.",
      };
    }

    return {
      label: "Cielo cubierto",
      desc: "Riesgo alto de nubosidad. Sería recomendable buscar una zona alternativa con mejor visibilidad.",
    };
  };

  const cloudRating = getCloudAdvisory(weather.cloudCover);

  return (
    <div
      id="weather-widget"
      className="relative overflow-hidden bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-800"
    >
      <div
        className={`absolute -top-16 -right-16 w-36 h-36 rounded-full blur-3xl transition-colors duration-1000 ${
          weather.cloudCover < 20 ? "bg-emerald-500/5" : "bg-amber-500/5"
        }`}
      />

      <div className="flex items-center justify-between mb-5 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <CloudSun className="w-5 h-5 text-blue-500" />
          <div>
            <h3 className="font-sans font-bold text-slate-800 text-sm">
              Simulación meteorológica educativa
            </h3>
            <p className="text-[11px] text-slate-500">
              Condiciones orientativas para el eclipse del 12 de agosto de 2026
            </p>
          </div>
        </div>

        <button
          onClick={refreshSimulation}
          disabled={loading}
          className="p-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 transition rounded-xl border border-slate-200 flex items-center justify-center text-slate-600"
          title="Actualizar simulación meteorológica"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-amber-500" : ""}`} />
        </button>
      </div>

      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-start gap-3">
            <Thermometer className="w-5 h-5 text-rose-500 mt-1" />
            <div>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider block">
                Temperatura
              </span>
              <span className="text-xl font-extrabold font-mono text-slate-800">
                {weather.temperature}°C
              </span>
              <span className="text-[10px] text-blue-600 block mt-0.5">
                Bajada estimada: -{weather.temperatureDrop}°C durante la totalidad
              </span>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-start gap-3">
            <Eye className="w-5 h-5 text-blue-500 mt-1" />
            <div>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider block">
                Calidad de observación
              </span>
              <span className="text-xs font-bold block mt-1 text-emerald-600">
                Seeing {weather.seeingQuality}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                Humedad: {weather.humidity}%
              </span>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-500">
              Cobertura nubosa simulada:
            </span>
            <span className="text-sm font-bold font-mono text-slate-700">
              {weather.cloudCover}%
            </span>
          </div>

          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden mb-3">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                weather.cloudCover < 15
                  ? "bg-emerald-500"
                  : weather.cloudCover < 30
                  ? "bg-blue-500"
                  : "bg-amber-500"
              }`}
              style={{ width: `${weather.cloudCover}%` }}
            />
          </div>

          <div className="border rounded-xl p-2.5 text-xs bg-white border-slate-200">
            <div className="font-bold flex items-center gap-1 text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
              Valoración: {cloudRating.label}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
              {cloudRating.desc}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 justify-between text-xs px-2.5 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-slate-600">
          <div className="flex items-center gap-2">
            <Wind className="w-3.5 h-3.5 text-slate-400" />
            <span>Viento de superficie:</span>
          </div>
          <span className="font-mono text-slate-700 font-semibold">
            {weather.windSpeed} km/h del {weather.windDirection}
          </span>
        </div>

        <div>
          <h4 className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mb-2 border-b border-slate-100 pb-1">
            Cronograma atmosférico del eclipse
          </h4>

          <div className="flex flex-col gap-2">
            {weather.hourly.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 last:border-0 hover:bg-slate-50 px-1 rounded transition"
              >
                <span className="font-mono font-bold text-slate-500 w-12">
                  {item.time}
                </span>
                <span className="text-[11px] font-semibold text-slate-600 flex-1">
                  {item.description}
                </span>
                <div className="flex items-center gap-4">
                  <span className="text-slate-400 font-mono text-[11px]">
                    {item.clouds}% nubes
                  </span>
                  <span className="font-mono font-bold text-slate-700 w-12 text-right">
                    {item.temp}°C
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-[10px] text-slate-400 text-center">
          Última actualización de la simulación: {lastUpdated.toLocaleTimeString()} ·
          Datos orientativos, no equivalen a una predicción meteorológica oficial.
        </div>
      </div>
    </div>
  );
}
