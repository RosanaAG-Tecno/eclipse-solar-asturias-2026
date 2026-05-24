/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ShieldCheck, ShieldAlert, CheckCircle, XCircle, AlertCircle } from "lucide-react";

export default function SafetyMeasures() {
  const [checklist, setChecklist] = useState({
    isoSeal: false,
    noScratches: false,
    noBinocularsWithGlasses: false,
    timeAwareness: false,
  });

  const allClear = Object.values(checklist).every((val) => val === true);

  const toggleCheck = (id: keyof typeof checklist) => {
    setChecklist(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div id="safety-measures" className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-800">
      <div className="flex items-center gap-2.5 mb-5 border-b border-slate-100 pb-4">
        <ShieldCheck className="w-5 h-5 text-emerald-600 animate-pulse" />
        <h3 className="font-sans font-bold text-slate-800 text-sm">Guía Crítica de Seguridad Ocular</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Safe methods (SÍ) */}
        <div className="bg-slate-50 border border-emerald-500/15 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <h4 className="font-bold text-emerald-800 text-sm font-sans">Métodos Homologados (SÍ)</h4>
          </div>
          <ul className="space-y-3 text-xs text-slate-600">
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-1 font-bold">•</span>
              <span>
                <strong className="text-slate-700">Gafas de Eclipse ISO 12312-2:</strong> El único visor directo homologado. Filtran el 99.999% de la radiación ultravioleta, visible e infrarroja.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-1 font-bold">•</span>
              <span>
                <strong className="text-slate-700">Telescopios con filtro frontal Mylar:</strong> El filtro DEBE situarse al frente, tapando el objetivo principal. Jamás mires con gafas puestas por un ocular desprotegido.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-1 font-bold">•</span>
              <span>
                <strong className="text-slate-700">Caja estenopeica (Proyección indirecta):</strong> Un simple alfiler en una caja proyecta la silueta del sol sobre una superficie blanca trasera. 100% seguro.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-1 font-bold">•</span>
              <span>
                <strong className="text-slate-700">Totality Naked Eye:</strong> Solo puedes mirar a simple vista durante el eclipse total estricto (cuando el sol se cubra por completo, 20:27 a 20:29).
              </span>
            </li>
          </ul>
        </div>

        {/* Dangerous methods (NO) */}
        <div className="bg-slate-50 border border-rose-500/15 rounded-2xl p-4.5">
          <div className="flex items-center gap-2 mb-3">
            <XCircle className="w-5 h-5 text-rose-600" />
            <h4 className="font-bold text-rose-800 text-sm font-sans">Métodos Prohibidos (NO)</h4>
          </div>
          <ul className="space-y-3 text-xs text-slate-600">
            <li className="flex items-start gap-2">
              <span className="text-rose-600 mt-1 font-bold">•</span>
              <span>
                <strong className="text-slate-700">Gafas de Sol comunes:</strong> Ni las más costosas o polarizadas protegen tu retina de las quemaduras por infrarrojos invisibles. Tampoco apilando varias.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-600 mt-1 font-bold">•</span>
              <span>
                <strong className="text-slate-700">Radiografías, CDs o DVD velados:</strong> No bloquean las radiaciones infrarrojas que causan retinopatía solar (ceguera permanente sin dolor instantáneo).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-600 mt-1 font-bold">•</span>
              <span>
                <strong className="text-slate-700">Máscara de soldadura débil:</strong> Solo son seguros los vidrios de grado 14 o superior. Los de bricolaje común suelen ser de grado 10-12 y resultan peligrosos.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-600 mt-1 font-bold">•</span>
              <span>
                <strong className="text-slate-700">Cámaras de fotos o teléfonos móviles directos:</strong> Puedes derretir el sensor óptico del dispositivo y quemar tu retina a través del visor digital reflex.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Interactive quiz checklist */}
      <div className="mt-6 bg-slate-50 rounded-2xl border border-slate-200 p-5">
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle className="w-4 h-4 text-amber-600" />
          <h4 className="font-bold text-slate-800 text-[11px] uppercase tracking-wider font-sans">
            Autodiagnóstico de Preparación Segura
          </h4>
        </div>

        <p className="text-xs text-slate-500 mb-4">
          Antes de salir a observar el eclipse en Oviedo, completa nuestro checklist de seguridad e higiene visual obligado:
        </p>

        <div className="space-y-2.5">
          <label className="flex items-start gap-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer select-none hover:bg-slate-100/50 transition">
            <input 
              type="checkbox" 
              checked={checklist.isoSeal} 
              onChange={() => toggleCheck("isoSeal")}
              className="mt-1 w-4 h-4 text-emerald-600 border-slate-300 bg-white rounded cursor-pointer accent-emerald-500" 
            />
            <span className="text-xs text-slate-600">
              Mis gafas de eclipse tienen el sello de certificación <strong>ISO 12312-2</strong> oficial impreso en el cartón o patilla.
            </span>
          </label>

          <label className="flex items-start gap-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer select-none hover:bg-slate-100/50 transition">
            <input 
              type="checkbox" 
              checked={checklist.noScratches} 
              onChange={() => toggleCheck("noScratches")}
              className="mt-1 w-4 h-4 text-emerald-600 border-slate-300 bg-white rounded cursor-pointer accent-emerald-500" 
            />
            <span className="text-xs text-slate-600">
              He inspeccionado el filtro solar contra arañazos, raspaduras, arrugas o agujeros minúsculos por donde pudiese filtrarse luz filtrada.
            </span>
          </label>

          <label className="flex items-start gap-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer select-none hover:bg-slate-100/50 transition">
            <input 
              type="checkbox" 
              checked={checklist.noBinocularsWithGlasses} 
              onChange={() => toggleCheck("noBinocularsWithGlasses")}
              className="mt-1 w-4 h-4 text-emerald-600 border-slate-300 bg-white rounded cursor-pointer accent-emerald-500" 
            />
            <span className="text-xs text-slate-600">
              He asimilado que <strong>bajo ningún concepto</strong> mirará por unos prismáticos directos llevando puestas las gafas de eclipse de cartón.
            </span>
          </label>

          <label className="flex items-start gap-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer select-none hover:bg-slate-100/50 transition">
            <input 
              type="checkbox" 
              checked={checklist.timeAwareness} 
              onChange={() => toggleCheck("timeAwareness")}
              className="mt-1 w-4 h-4 text-emerald-600 border-slate-300 bg-white rounded cursor-pointer accent-emerald-500" 
            />
            <span className="text-xs text-slate-600">
              Conozco los horarios precisos en Asturias (totallidad: <strong>20:27 a 20:29</strong>) para saber cuándo ocultarme si desaparece el sol y cuándo protegerme de vuelta.
            </span>
          </label>
        </div>

        {/* Diagnostic rating status alerts */}
        <div className="mt-4 pt-3.5 border-t border-slate-200">
          {allClear ? (
            <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-xl text-xs">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <div>
                <span className="font-bold">¡Excelente - Observación Segura Garantizada!</span>
                <p className="text-[11px] text-slate-600 mt-0.5">Estás totalmente listo para ver el eclipse sin ningún riesgo de lesiones oculares. ¡Disfruta el atardecer cósmico!</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 text-amber-700 p-3 rounded-xl text-xs">
              <ShieldAlert className="w-5 h-5 shrink-0 animate-pulse text-amber-600" />
              <div>
                <span className="font-bold">Aviso: Checklist de seguridad incompleto</span>
                <p className="text-[11px] text-slate-500 mt-0.5">Completa de forma consciente las casillas superiores para certificar que tu visibilidad reúne garantías homologadas.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
