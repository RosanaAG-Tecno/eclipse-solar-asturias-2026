/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { CloudRain, Wind, Thermometer, RefreshCw, AlertTriangle, CloudSun, Eye } from "lucide-react";
import { WeatherForecast } from "../types";

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherForecast | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/weather");
      if (!response.ok) {
        throw new Error("Error al obtener la predicción del tiempo");
      }
      const data: WeatherForecast = await response.json();
      setWeather(data);
      setLastUpdated(new Date());
    } catch (err: any) {
      setError(err.message || "Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
    // Auto-update every 60 seconds
    const interval = setInterval(fetchWeather, 60000);
    return () => clearInterval(interval);
  }, []);

  if (error) {
    return (
      <div className="bg-slate-900 border border-rose-500/20 rounded-3xl p-6 text-white flex flex-col items-center justify-center text-center">
        <AlertTriangle className="w-10 h-10 text-rose-500 mb-2" />
        <p className="text-slate-200 font-semibold">Problema al cargar la predicción</p>
        <p className="text-xs text-slate-400 mt-1">{error}</p>
        <button
          onClick={fetchWeather}
          className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 transition rounded-xl text-xs flex items-center gap-2 border border-slate-700"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reintentar
        </button>
      </div>
    );
  }

  // Get cloud-cover advisory rating
  const getCloudAdvisory = (clouds: number) => {
    if (clouds <= 10) return { label: "Cielo Prístino", color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5", desc: "Visibilidad excelente. Espectáculo garantizado al 100%." };
    if (clouds <= 25) return { label: "Muy Despejado", color: "text-blue-400 border-blue-500/20 bg-blue-500/5", desc: "Nubes menores dispersas. Ningún obstáculo relevante." };
    if (clouds <= 45) return { label: "Nubes Pasajeras", color: "text-amber-400 border-amber-500/20 bg-amber-500/5", desc: "Nubes finas circulando. Podría enturbiar levemente la corona." };
    return { label: "Cielo Cubierto", color: "text-rose-400 border-rose-500/20 bg-rose-500/5", desc: "Riesgo alto de nubes. Considera desplazarte unos kilómetros al este." };
  };

  const cloudRating = weather ? getCloudAdvisory(weather.cloudCover) : null;

  return (
    <div id="weather-widget" className="relative overflow-hidden bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-800">
      {/* Dynamic glow decoration based on cloud cover */}
      <div className={`absolute -top-16 -right-16 w-36 h-36 rounded-full blur-3xl transition-colors duration-1000 ${
        weather && weather.cloudCover < 20 ? "bg-emerald-500/5" : "bg-amber-500/5"
      }`} />

      <div className="flex items-center justify-between mb-5 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <CloudSun className="w-5 h-5 text-blue-500" />
          <h3 className="font-sans font-bold text-slate-800 text-sm">Tiempo Asturiano Oficial (12-Ago)</h3>
        </div>
        <button
          onClick={fetchWeather}
          disabled={loading}
          className="p-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 transition rounded-xl border border-slate-200 flex items-center justify-center text-slate-600"
          title="Actualizar predicción meteorológica"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-amber-500" : ""}`} />
        </button>
      </div>

      {loading && !weather ? (
        <div className="flex flex-col items-center justify-center py-12">
          <RefreshCw className="w-8 h-8 text-amber-550 animate-spin" />
          <span className="text-xs text-slate-500 mt-2">Calculando telemetría meteorológica...</span>
        </div>
      ) : weather ? (
        <div className="flex flex-col gap-5">
          {/* Main metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-start gap-3">
              <Thermometer className="w-5 h-5 text-rose-500 mt-1" />
              <div>
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider block">Temperatura</span>
                <span className="text-xl font-extrabold font-mono text-slate-800">{weather.temperature}°C</span>
                <span className="text-[10px] text-blue-600 block mt-0.5">Bajada: -{weather.temperatureDrop}°C en totalidad</span>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-start gap-3">
              <Eye className="w-5 h-5 text-blue-500 mt-1" />
              <div>
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider block">Calidad Observación</span>
                <span className={`text-xs font-bold block mt-1 ${
                  weather.seeingQuality === "Excelente" ? "text-emerald-600" : "text-blue-600"
                }`}>
                  Seeing {weather.seeingQuality}
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">Humedad: {weather.humidity}%</span>
              </div>
            </div>
          </div>

          {/* Cloud Cover Gauge Indicator */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                Cobertura Nubosa total:
              </span>
              <span className="text-sm font-bold font-mono text-slate-700">{weather.cloudCover}%</span>
            </div>
            
            {/* Progress bar */}
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden mb-3">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${
                  weather.cloudCover < 15 ? "bg-emerald-500" : weather.cloudCover < 30 ? "bg-blue-500" : "bg-amber-500"
                }`}
                style={{ width: `${weather.cloudCover}%` }}
              />
            </div>

            {cloudRating && (
              <div className={`border rounded-xl p-2.5 text-xs bg-white border-slate-200`}>
                <div className="font-bold flex items-center gap-1 text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                  Pronóstico: {cloudRating.label}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{cloudRating.desc}</div>
              </div>
            )}
          </div>

          {/* Horizontal Wind & Direction Details */}
          <div className="flex items-center gap-2 justify-between text-xs px-2.5 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-slate-600">
            <div className="flex items-center gap-2">
              <Wind className="w-3.5 h-3.5 text-slate-400" />
              <span>Viento de superficie:</span>
            </div>
            <span className="font-mono text-slate-700 font-semibold">{weather.windSpeed} km/h del {weather.windDirection}</span>
          </div>

          {/* Mini Hourly Timeline */}
          <div>
            <h4 className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mb-2 border-b border-slate-100 pb-1">
              Cronograma Atmosférico Solar
            </h4>
            <div className="flex flex-col gap-2">
              {weather.hourly.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 last:border-0 hover:bg-slate-50 px-1 rounded transition">
                  <span className="font-mono font-bold text-slate-500 w-12">{item.time}</span>
                  <span className="text-[11px] font-semibold text-slate-600 flex-1">{item.description}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-slate-400 font-mono text-[11px]">{item.clouds}% nubes</span>
                    <span className="font-mono font-bold text-slate-700 w-12 text-right">{item.temp}°C</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[10px] text-slate-400 text-center">
            Última telemetría: {lastUpdated.toLocaleTimeString()} • Los datos asimilan nubes costeras.
          </div>
        </div>
      ) : null}
    </div>
  );
}
