/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WeatherForecast {
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  cloudCover: number;
  seeingQuality: "Excelente" | "Buena" | "Media" | "Baja";
  temperatureDrop: number; // Grados que bajará durante la totalidad
  hourly: Array<{
    time: string;
    temp: number;
    clouds: number;
    description: string;
  }>;
}

export interface EclipseNews {
  title: string;
  date: string;
  source: string;
  summary: string;
  relatedUrl?: string;
  isSimulated?: boolean;
}

export interface ChatMessage {
  role: "user" | "model";
  text: string;
}

export interface ObservationPoint {
  name: string;
  municipality: string;
  distance: string; // From Las Regueras center
  description: string;
  coordinates: { lat: number; lng: number };
  highlight: string;
  idealFor: string;
}

export interface EclipseStage {
  id: number;
  phase: string;
  time: string;
  sunAltitude: number; // degrees
  coveragePercent: number; // percentage covered by moon
  description: string;
  phenomenon: string; // e.g. "Primer contacto", "Anillo de diamantes", "Corona Solar", "Ocaso eclipsado"
}
