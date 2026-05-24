/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { EclipseNews, ChatMessage } from "../types";
import { Newspaper, Send, MessageSquare, RefreshCw, Sparkles, HelpCircle, Loader2 } from "lucide-react";

export default function NewsAndChat() {
  // --- News states ---
  const [news, setNews] = useState<EclipseNews[]>([]);
  const [newsLoading, setNewsLoading] = useState<boolean>(true);
  const [newsError, setNewsError] = useState<string | null>(null);

  // --- Chat states ---
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "¡Hola! Soy tu asistente científico del Eclipse 12-Ago-2026, representando al colectivo de astrofísica local. Pregúntame lo que quieras sobre enclaves en **Oviedo**, horas clave, seguridad visual o física del eclipse. ¿En qué te puedo asesorar hoy?"
    }
  ]);
  const [userInput, setUserInput] = useState<string>("");
  const [chatLoading, setChatLoading] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Fetch news articles from Express backend
  const fetchNews = async () => {
    setNewsLoading(true);
    setNewsError(null);
    try {
      const response = await fetch("/api/news");
      if (!response.ok) {
        throw new Error("Fallo al descargar noticias");
      }
      const data: EclipseNews[] = await response.json();
      setNews(data);
    } catch (err: any) {
      setNewsError(err.message || "Error al conectar con el servidor informativo");
    } finally {
      setNewsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, chatLoading]);

  // Handle send message to chatbot API
  const handleSendMessage = async (customPrompt?: string) => {
    const promptToSend = customPrompt || userInput;
    if (!promptToSend.trim() || chatLoading) return;

    const newUserMessage: ChatMessage = { role: "user", text: promptToSend };
    setChatHistory(prev => [...prev, newUserMessage]);
    
    if (!customPrompt) setUserInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatHistory, newUserMessage]
        })
      });

      if (!response.ok) {
        throw new Error("No se pudo conectar con el asistente de IA");
      }

      const data = await response.json();
      setChatHistory(prev => [...prev, { role: "model", text: data.text }]);
    } catch (err: any) {
      setChatHistory(prev => [
        ...prev,
        {
          role: "model",
          text: `❌ Oh, disculpa, hubo un contratiempo informático: **${err.message}**. Por favor, intenta de nuevo o haz una consulta sencilla.`
        }
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleSuggestClick = (prompt: string) => {
    handleSendMessage(prompt);
  };

  return (
    <div id="news-and-chat" className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      
      {/* LEFT COLUMN: News Bulletin */}
      <div className="xl:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-800 flex flex-col justify-between min-h-[500px]">
        <div>
          <div className="flex items-center justify-between mb-5 border-b border-slate-105 pb-4">
            <div className="flex items-center gap-2.5">
              <Newspaper className="w-5 h-5 text-amber-550" />
              <h3 className="font-sans font-bold text-slate-805 text-base">Noticiario del Eclipse 2026</h3>
            </div>
            <button
              onClick={fetchNews}
              disabled={newsLoading}
              className="p-1.5 bg-slate-50 hover:bg-slate-100 disabled:opacity-50 transition rounded-xl border border-slate-200 flex items-center justify-center text-slate-600"
              title="Actualizar noticias"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${newsLoading ? "animate-spin text-amber-600" : ""}`} />
            </button>
          </div>

          {newsLoading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <Loader2 className="w-8 h-8 text-amber-550 animate-spin" />
              <span className="text-xs text-slate-400 mt-2">Sondeando prensa asturiana con IA...</span>
            </div>
          ) : newsError ? (
            <div className="text-center py-12">
              <p className="text-xs text-rose-500 font-semibold">{newsError}</p>
              <button 
                onClick={fetchNews} 
                className="mt-3 px-3.5 py-1.5 bg-slate-100 border border-slate-200 text-slate-700 rounded-xl text-xs hover:bg-slate-200 transition"
              >
                Reintentar
              </button>
            </div>
          ) : (
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
              {news.map((item, idx) => (
                <div key={idx} className="bg-slate-50/70 hover:bg-slate-50/100 border border-slate-200 p-4 rounded-2xl flex flex-col justify-between shadow-sm transition-all duration-200">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] mb-1.5">
                      <span className="text-slate-450 font-mono font-medium">{item.date}</span>
                      <span className="bg-slate-200/80 text-slate-700 px-2.5 py-0.5 rounded-full font-bold">{item.source}</span>
                    </div>
                    <h4 className="font-sans font-bold text-xs sm:text-sm text-slate-800 leading-snug">{item.title}</h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.summary}</p>
                  </div>
                  {item.relatedUrl && (
                    <div className="mt-3 flex items-center justify-between pointer-events-auto">
                      <a 
                        href={item.relatedUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-[11px] text-amber-600 hover:text-amber-700 font-bold transition flex items-center gap-1 cursor-pointer"
                      >
                        Leer en el medio original ↗
                      </a>
                      {item.isSimulated && (
                        <span className="text-[10px] text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-md font-mono">
                          Boletín Especial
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
          Sondeo automatizado alimentado por Google Grounding Search para garantizar fidelidad en prensa local.
        </div>
      </div>

      {/* RIGHT COLUMN: AI Chatbox */}
      <div className="xl:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-800 flex flex-col justify-between min-h-[500px]">
        <div>
          <div className="flex items-center justify-between mb-4 border-b border-slate-105 pb-4">
            <div className="flex items-center gap-2.5">
              <MessageSquare className="w-5 h-5 text-blue-500" />
              <div>
                <h3 className="font-sans font-bold text-slate-805 text-base">Asesor Científico IA (Oviedo)</h3>
                <p className="text-[10px] text-slate-400">Preguntas y respuestas rigurosas sobre el eclipse</p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-[10px] bg-blue-550/10 border border-blue-500/20 px-2.5 py-0.5 rounded-full text-blue-600 font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-blue-500 animate-pulse" />
              Online
            </span>
          </div>

          {/* Messages Feed panel */}
          <div className="space-y-3 h-[270px] overflow-y-auto pr-1 p-2 bg-slate-50 border border-slate-200 rounded-2xl mb-4">
            {chatHistory.map((msg, index) => (
              <div 
                key={index} 
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div 
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    msg.role === "user" 
                      ? "bg-blue-600 text-white rounded-tr-none shadow-sm" 
                      : "bg-white text-slate-800 rounded-tl-none border border-slate-220 shadow-sm"
                  }`}
                  style={{ whiteSpace: "pre-line" }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {chatLoading && (
              <div className="flex items-center gap-2 text-xs text-slate-500 p-2 pl-3 bg-white rounded-xl w-36 border border-slate-200 animate-pulse shadow-sm">
                <Loader2 className="w-3.5 h-3.5 text-blue-500 animate-spin" />
                <span>Analizando órbita...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input area & suggestions bar */}
        <div>
          {/* Quick suggestions */}
          <div className="mb-3">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block mb-1.5 flex items-center gap-1">
              <HelpCircle className="w-3 h-3 text-slate-400" /> Consultas de un click:
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button 
                onClick={() => handleSuggestClick("¿A qué hora exacta empieza la totalidad en Oviedo?")}
                className="text-[10px] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2 py-1 rounded-lg text-slate-600 transition"
              >
                ¿A qué hora en Oviedo?
              </button>
              <button 
                onClick={() => handleSuggestClick("¿Por qué es peligroso mirar al sol con radiografías?")}
                className="text-[10px] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2 py-1 rounded-lg text-slate-600 transition"
              >
                ¿Por qué peligro radiografía?
              </button>
              <button 
                onClick={() => handleSuggestClick("¿Se oscurecerá el cielo de día por completo en Oviedo?")}
                className="text-[10px] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2 py-1 rounded-lg text-slate-600 transition"
              >
                ¿Se hará de noche?
              </button>
            </div>
          </div>

          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-1.5 focus-within:border-blue-400 focus-within:bg-white transition-all duration-300"
          >
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Pregúntale al experto (ej. ¿Se caerá el viento?)..."
              disabled={chatLoading}
              className="flex-1 bg-transparent border-0 outline-none text-xs text-slate-755 placeholder-slate-400 px-2.5 outline-hidden"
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
