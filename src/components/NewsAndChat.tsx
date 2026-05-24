/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { EclipseNews, ChatMessage } from "../types";
import {
  Newspaper,
  Send,
  MessageSquare,
  RefreshCw,
  Sparkles,
  HelpCircle,
  BookOpen,
} from "lucide-react";

const STATIC_NEWS: EclipseNews[] = [
  {
    date: "Recurso oficial",
    source: "IGN",
    title: "Información astronómica oficial sobre eclipses",
    summary:
      "Consulta recursos del Instituto Geográfico Nacional sobre eclipses, observación astronómica y efemérides. Es la referencia principal para horarios y datos oficiales en España.",
    relatedUrl: "https://www.ign.es/",
    isSimulated: false,
  },
  {
    date: "Recurso educativo",
    source: "NASA",
    title: "NASA Eclipse Web Site",
    summary:
      "Material divulgativo y técnico sobre eclipses solares y lunares, trayectorias, seguridad visual y explicación del fenómeno astronómico.",
    relatedUrl: "https://eclipse.gsfc.nasa.gov/",
    isSimulated: false,
  },
  {
    date: "Seguridad visual",
    source: "NASA",
    title: "Cómo observar un eclipse solar de forma segura",
    summary:
      "Recuerda que durante las fases parciales nunca se debe mirar al Sol sin filtros homologados. Las gafas deben cumplir la norma ISO 12312-2.",
    relatedUrl: "https://science.nasa.gov/eclipses/safety/",
    isSimulated: false,
  },
  {
    date: "Actividad de aula",
    source: "Observatorio educativo",
    title: "Preparar la observación desde Asturias",
    summary:
      "Para observar el eclipse en Oviedo y valles cercanos conviene buscar un horizonte oeste-noroeste despejado, sin montañas, edificios ni arbolado alto.",
    relatedUrl: "https://www.ign.es/",
    isSimulated: true,
  },
];

function getLocalAnswer(question: string): string {
  const q = question.toLowerCase();

  if (
    q.includes("hora") ||
    q.includes("cuándo") ||
    q.includes("cuando") ||
    q.includes("totalidad") ||
    q.includes("empieza")
  ) {
    return (
      "Para Oviedo, la totalidad se producirá aproximadamente entre las 20:27 y las 20:29 del 12 de agosto de 2026. " +
      "La fase parcial empieza antes, por lo que la protección visual debe utilizarse durante todo el proceso salvo en los brevísimos instantes de totalidad completa."
    );
  }

  if (
    q.includes("seguridad") ||
    q.includes("gafas") ||
    q.includes("mirar") ||
    q.includes("radiografía") ||
    q.includes("radiografias") ||
    q.includes("filtro")
  ) {
    return (
      "La regla esencial es clara: durante las fases parciales nunca se debe mirar directamente al Sol sin protección homologada. " +
      "No sirven radiografías, gafas de sol, cristales ahumados, CDs ni filtros improvisados. Las gafas deben estar certificadas con la norma ISO 12312-2 y no deben tener arañazos ni daños."
    );
  }

  if (q.includes("oviedo") || q.includes("naranco") || q.includes("asturias")) {
    return (
      "En Asturias el eclipse se observará con el Sol muy bajo sobre el horizonte oeste-noroeste. " +
      "En Oviedo hay que evitar obstáculos en esa dirección. Zonas altas pueden ayudar, pero solo si el horizonte queda realmente despejado. " +
      "El Naranco puede ser interesante, aunque habría que comprobar la visibilidad exacta hacia el oeste-noroeste."
    );
  }

  if (
    q.includes("temperatura") ||
    q.includes("frío") ||
    q.includes("frio") ||
    q.includes("calor")
  ) {
    return (
      "Durante la totalidad puede apreciarse un descenso de temperatura porque la Luna bloquea temporalmente la radiación solar directa. " +
      "La bajada puede ser de varios grados, aunque dependerá de la nubosidad, el viento, la humedad y el relieve local."
    );
  }

  if (
    q.includes("noche") ||
    q.includes("oscuro") ||
    q.includes("oscuridad") ||
    q.includes("luz")
  ) {
    return (
      "Durante la totalidad el cielo se oscurece de forma muy notable, pero no es exactamente igual que una noche cerrada. " +
      "La luz ambiental puede adquirir tonos fríos o plateados, aparecen sombras más marcadas y pueden verse planetas o estrellas brillantes si el cielo está despejado."
    );
  }

  if (
    q.includes("observación") ||
    q.includes("observacion") ||
    q.includes("ver") ||
    q.includes("dónde") ||
    q.includes("donde")
  ) {
    return (
      "Para elegir un buen punto de observación, busca un lugar seguro, amplio y con horizonte oeste-noroeste despejado. " +
      "Evita carreteras, taludes, tejados y lugares con obstáculos. Conviene llegar con antelación, llevar gafas homologadas, agua y una linterna pequeña."
    );
  }

  if (
    q.includes("qué es") ||
    q.includes("que es") ||
    q.includes("por qué ocurre") ||
    q.includes("por que ocurre") ||
    q.includes("luna") ||
    q.includes("sol")
  ) {
    return (
      "Un eclipse solar ocurre cuando la Luna se sitúa entre la Tierra y el Sol y proyecta su sombra sobre una zona de la superficie terrestre. " +
      "En un eclipse total, desde la franja de totalidad, la Luna llega a cubrir completamente el disco solar durante un tiempo muy breve."
    );
  }

  return (
    "Puedo ayudarte con cuestiones relacionadas con el eclipse solar total del 12 de agosto de 2026 en Asturias: horarios, seguridad visual, observación desde Oviedo, condiciones ambientales y explicación del fenómeno. " +
    "Prueba a preguntarme, por ejemplo: “¿A qué hora será la totalidad en Oviedo?” o “¿Qué gafas son seguras?”."
  );
}

export default function NewsAndChat() {
  const [news, setNews] = useState<EclipseNews[]>(STATIC_NEWS);
  const [newsLoading, setNewsLoading] = useState<boolean>(false);

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      role: "model",
      text:
        "¡Hola! Soy tu asistente científico local sobre el Eclipse 12-Ago-2026. " +
        "Puedo ayudarte con horarios, seguridad visual, observación desde Oviedo, condiciones ambientales y explicación del fenómeno. ¿Qué quieres saber?",
    },
  ]);

  const [userInput, setUserInput] = useState<string>("");
  const [chatLoading, setChatLoading] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const refreshNews = () => {
    setNewsLoading(true);

    setTimeout(() => {
      setNews([...STATIC_NEWS]);
      setNewsLoading(false);
    }, 400);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, chatLoading]);

  const handleSendMessage = (customPrompt?: string) => {
    const promptToSend = customPrompt || userInput;

    if (!promptToSend.trim() || chatLoading) return;

    const newUserMessage: ChatMessage = {
      role: "user",
      text: promptToSend,
    };

    setChatHistory((prev) => [...prev, newUserMessage]);

    if (!customPrompt) {
      setUserInput("");
    }

    setChatLoading(true);

    setTimeout(() => {
      const answer = getLocalAnswer(promptToSend);

      setChatHistory((prev) => [
        ...prev,
        {
          role: "model",
          text: answer,
        },
      ]);

      setChatLoading(false);
    }, 500);
  };

  const handleSuggestClick = (prompt: string) => {
    handleSendMessage(prompt);
  };

  return (
    <div id="news-and-chat" className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      <div className="xl:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-800 flex flex-col justify-between min-h-[500px]">
        <div>
          <div className="flex items-center justify-between mb-5 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <Newspaper className="w-5 h-5 text-amber-500" />
              <div>
                <h3 className="font-sans font-bold text-slate-800 text-base">
                  Recursos sobre el Eclipse 2026
                </h3>
                <p className="text-[10px] text-slate-400">
                  Enlaces y boletines educativos para preparar la observación
                </p>
              </div>
            </div>

            <button
              onClick={refreshNews}
              disabled={newsLoading}
              className="p-1.5 bg-slate-50 hover:bg-slate-100 disabled:opacity-50 transition rounded-xl border border-slate-200 flex items-center justify-center text-slate-600"
              title="Actualizar recursos"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${
                  newsLoading ? "animate-spin text-amber-600" : ""
                }`}
              />
            </button>
          </div>

          {newsLoading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <RefreshCw className="w-8 h-8 text-amber-500 animate-spin" />
              <span className="text-xs text-slate-400 mt-2">
                Actualizando recursos locales...
              </span>
            </div>
          ) : (
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
              {news.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50/70 hover:bg-slate-50 border border-slate-200 p-4 rounded-2xl flex flex-col justify-between shadow-sm transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] mb-1.5">
                      <span className="text-slate-500 font-mono font-medium">
                        {item.date}
                      </span>
                      <span className="bg-slate-200/80 text-slate-700 px-2.5 py-0.5 rounded-full font-bold">
                        {item.source}
                      </span>
                    </div>

                    <h4 className="font-sans font-bold text-xs sm:text-sm text-slate-800 leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  {item.relatedUrl && (
                    <div className="mt-3 flex items-center justify-between pointer-events-auto">
                      <a
                        href={item.relatedUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-amber-600 hover:text-amber-700 font-bold transition flex items-center gap-1 cursor-pointer"
                      >
                        Abrir recurso ↗
                      </a>

                      {item.isSimulated && (
                        <span className="text-[10px] text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-md font-mono">
                          Boletín de aula
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 text-[10px] text-slate-400 text-center border-t border-slate-100 pt-3">
          Recursos estáticos para GitHub Pages. No dependen de servidor ni de claves API.
        </div>
      </div>

      <div className="xl:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-800 flex flex-col justify-between min-h-[500px]">
        <div>
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <MessageSquare className="w-5 h-5 text-blue-500" />

              <div>
                <h3 className="font-sans font-bold text-slate-800 text-base">
                  Asesor científico local
                </h3>
                <p className="text-[10px] text-slate-400">
                  Respuestas predefinidas sobre el eclipse y su observación segura
                </p>
              </div>
            </div>

            <span className="flex items-center gap-1 text-[10px] bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full text-emerald-700 font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-emerald-500" />
              Local
            </span>
          </div>

          <div className="space-y-3 h-[270px] overflow-y-auto pr-1 p-2 bg-slate-50 border border-slate-200 rounded-2xl mb-4">
            {chatHistory.map((msg, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white rounded-tr-none shadow-sm"
                      : "bg-white text-slate-800 rounded-tl-none border border-slate-200 shadow-sm"
                  }`}
                  style={{ whiteSpace: "pre-line" }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {chatLoading && (
              <div className="flex items-center gap-2 text-xs text-slate-500 p-2 pl-3 bg-white rounded-xl w-40 border border-slate-200 animate-pulse shadow-sm">
                <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                <span>Buscando respuesta...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        <div>
          <div className="mb-3">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block mb-1.5 flex items-center gap-1">
              <HelpCircle className="w-3 h-3 text-slate-400" />
              Consultas de un clic:
            </span>

            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() =>
                  handleSuggestClick("¿A qué hora exacta empieza la totalidad en Oviedo?")
                }
                className="text-[10px] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2 py-1 rounded-lg text-slate-600 transition"
              >
                ¿A qué hora en Oviedo?
              </button>

              <button
                onClick={() =>
                  handleSuggestClick("¿Por qué es peligroso mirar al sol con radiografías?")
                }
                className="text-[10px] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2 py-1 rounded-lg text-slate-600 transition"
              >
                ¿Por qué peligro radiografía?
              </button>

              <button
                onClick={() =>
                  handleSuggestClick("¿Se oscurecerá el cielo de día por completo en Oviedo?")
                }
                className="text-[10px] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2 py-1 rounded-lg text-slate-600 transition"
              >
                ¿Se hará de noche?
              </button>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-1.5 focus-within:border-blue-400 focus-within:bg-white transition-all duration-300"
          >
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Pregunta sobre el eclipse, seguridad u observación..."
              disabled={chatLoading}
              className="flex-1 bg-transparent border-0 outline-none text-xs text-slate-700 placeholder-slate-400 px-2.5"
            />

            <button
              type="submit"
              disabled={chatLoading || !userInput.trim()}
              className="p-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:hover:bg-blue-600 transition rounded-lg text-white font-medium flex items-center justify-center cursor-pointer pointer-events-auto"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
