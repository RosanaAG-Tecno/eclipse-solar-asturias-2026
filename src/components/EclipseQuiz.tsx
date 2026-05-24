import React, { useState } from "react";
import { 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  HelpCircle, 
  ArrowRight,
  Info,
  Award
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "¿Cuál es el único momento en el que es 100% seguro mirar al sol directamente sin proteger tus ojos?",
    options: [
      "Cuando el sol es una fina medialuna durante la fase parcial.",
      "Únicamente durante los 1m 41s de la fase de totalidad completa.",
      "Usando gafas de sol normales polarizadas superpuestas.",
      "A primeras horas de la tarde."
    ],
    correctAnswerIndex: 1,
    explanation: "Solo durante los breves segundos de la fase total, cuando la Luna bloquea al sol por completo, es seguro mirar sin filtro. Tanto las fases parciales como las gafas de sol comunes dejan pasar radiación infrarroja dañina que lesiona la retina sin causar dolor."
  },
  {
    id: 2,
    text: "¿A qué altitud aproximada sobre el horizonte occidental se producirá el eclipse total en Asturias?",
    options: [
      "A media altitud, en torno a los 45°.",
      "Muy alto en el cenit, directo sobre nuestras cabezas (85°).",
      "Extremadamente bajo, a tan solo unos ~6.3° de altitud.",
      "Bajo el nivel del horizonte oceánico, será invisible."
    ],
    correctAnswerIndex: 2,
    explanation: "Ocurrirá a solo 6.3° de altura, momentos antes del atardecer. Esto significa que montañas, árboles o edificios orientados al Oeste-Noroeste (285°) pueden bloquear el Sol. Es crítico buscar enclaves con el horizonte completamente limpio."
  },
  {
    id: 3,
    text: "¿Por qué NO debes usar radiografías veladas, CDs o películas de fotos antiguas como filtros solares?",
    options: [
      "Porque no bloquean el espectro infrarrojo y ultravioleta invisible.",
      "Porque hacen que la corona solar se vea de color rojo distorsionado.",
      "Porque magnifican el tamaño del sol como si fuesen una lupa.",
      "Porque son materiales inflamables bajo exposición directa."
    ],
    correctAnswerIndex: 0,
    explanation: "Estos objetos de desecho bajan la intensidad de la luz visible, pero no absorben el espectro infrarrojo (las longitudes de onda largas térmicas), permitiendo que la radiación invisible fría cocine literalmente fotorreceptores retinianos."
  },
  {
    id: 4,
    text: "¿Cuál es la certificación internacional estricta obligatoria para las gafas de eclipse homologadas?",
    options: [
      "Sello CE 2026 de calidad europea.",
      "Certificación ISO 12312-2 para observación directa.",
      "Protocolo IEEE de alineación estelar.",
      "Grado de soldadura industrial tipo 10."
    ],
    correctAnswerIndex: 1,
    explanation: "El estándar internacional ISO 12312-2 determina los límites estrictos de transmitancia para observar el sol directamente de manera segura. Sin este código impreso en el producto, la protección no está certificada."
  },
  {
    id: 5,
    text: "¿Qué curioso fenómeno de temperatura suele registrarse durante la umbra de la totalidad?",
    options: [
      "Un aumento imprevisto debido a la presión solar concentrada.",
      "Una caída térmica acusada (entre 2°C y 5°C), acompañada de un cambio en el viento.",
      "No se experimenta ninguna alteración climática medible.",
      "Lluvias torrenciales inmediatas sobre la cordillera."
    ],
    correctAnswerIndex: 1,
    explanation: "Al bloquearse la radiación solar de golpe, la temperatura ambiental desciende súbitamente varios grados en pocos minutos, recreando un micro-anochecer exprés que causa brisas de viento frías y confusión temporal en la fauna."
  }
];

export default function EclipseQuiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [showResultsTransition, setShowResultsTransition] = useState<boolean>(false);

  const handleOptionSelect = (optionIdx: number) => {
    if (quizFinished) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: optionIdx
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowResultsTransition(true);
      setQuizFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setQuizFinished(false);
    setShowResultsTransition(false);
  };

  // Score Calculation
  const totalQuestions = QUESTIONS.length;
  const correctCount = QUESTIONS.reduce((acc, question, qIdx) => {
    return acc + (selectedAnswers[qIdx] === question.correctAnswerIndex ? 1 : 0);
  }, 0);
  const incorrectCount = totalQuestions - correctCount;

  return (
    <div id="quiz-concurso" className="bg-white border border-slate-250 rounded-3xl p-6 shadow-md text-slate-800 flex flex-col justify-between transition-all duration-300">
      
      {/* Header section */}
      <div className="flex items-center justify-between mb-5 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <Trophy className="w-5 h-5 text-amber-500 animate-bounce" />
          <div>
            <h3 className="font-sans font-bold text-slate-800 text-base leading-none">
              ¿Qué sabes del eclipse?
            </h3>
            <p className="text-[10px] text-slate-500 mt-1">
              Pon a prueba tus conocimientos sobre la ciencia y seguridad del gran eclipse de Asturias
            </p>
          </div>
        </div>
        
        {!quizFinished && (
          <span className="text-xs bg-slate-100 border border-slate-200 text-slate-600 px-3 py-1 rounded-full font-mono font-bold">
            Pregunta {currentQuestionIndex + 1}/{totalQuestions}
          </span>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!quizFinished ? (
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-4 min-h-[300px] justify-between"
          >
            {/* Question Text */}
            <div>
              <h4 className="font-sans font-extrabold text-[#111827] text-sm sm:text-base leading-snug mb-4">
                {QUESTIONS[currentQuestionIndex].text}
              </h4>

              {/* Options Grid */}
              <div className="grid grid-cols-1 gap-2.5">
                {QUESTIONS[currentQuestionIndex].options.map((option, idx) => {
                  const isSelected = selectedAnswers[currentQuestionIndex] === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(idx)}
                      className={`w-full text-left p-4 rounded-2xl transition border flex items-start gap-3 text-xs sm:text-xs leading-relaxed ${
                        isSelected
                          ? "bg-slate-900 border-slate-900 text-white shadow-md font-medium"
                          : "bg-slate-50 border-slate-200 text-slate-650 hover:bg-slate-100 hover:border-slate-350 cursor-pointer"
                      }`}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 ${
                        isSelected 
                          ? "bg-amber-400 text-slate-950" 
                          : "bg-slate-200 text-slate-600"
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation button panel inside current view */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-4">
              <button
                onClick={handlePrev}
                disabled={currentQuestionIndex === 0}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 font-bold text-xs rounded-xl disabled:opacity-40 disabled:hover:bg-slate-100 transition flex items-center gap-1 cursor-pointer"
              >
                Anterior
              </button>

              <button
                onClick={handleNext}
                disabled={selectedAnswers[currentQuestionIndex] === undefined}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 text-white disabled:text-slate-400 border border-slate-900 font-bold text-xs rounded-xl transition flex items-center gap-1.5 cursor-pointer"
              >
                {currentQuestionIndex < totalQuestions - 1 ? (
                  <>
                    Siguiente
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                ) : (
                  "Finalizar Concurso"
                )}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col gap-5"
          >
            {/* Score & General Diagnostic Metrics */}
            <div className="p-5 bg-gradient-to-br from-slate-900 to-slate-800 border-0 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-center gap-5 justify-between">
              <div className="text-center sm:text-left">
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <Award className="w-5 h-5 text-amber-400 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-widest font-mono text-slate-350">
                    Resultados del Concurso
                  </span>
                </div>
                <h4 className="text-xl font-sans font-black tracking-tight mt-1">
                  Tu puntuación es {correctCount} de {totalQuestions}
                </h4>
                <p className="text-xs text-slate-300 mt-1 max-w-sm leading-relaxed">
                  {correctCount === totalQuestions
                    ? "¡Espectacular! Eres un erudito de la astrofísica y la seguridad ocular. Estás listo."
                    : correctCount >= 3
                    ? "¡Buen trabajo! Tienes claros los conceptos clave de seguridad, revisa los fallos inferiores."
                    : "Atención: Es imperativo revisar las medidas de seguridad ocular y horarios para una observación segura."}
                </p>
              </div>

              {/* Progress dial circular gauge mock */}
              <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    className="stroke-[#1e293b]"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    className="stroke-amber-400"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 - (251.2 * correctCount) / totalQuestions}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-black font-mono">
                    {Math.round((correctCount / totalQuestions) * 100)}%
                  </span>
                  <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Aprobado</span>
                </div>
              </div>
            </div>

            {/* ERROR AND RESOLUTION DETAILED TIMELINE WRAPPERS */}
            <div>
              <h5 className="text-[11px] text-slate-500 font-extrabold uppercase tracking-widest mb-3 border-b border-slate-100 pb-1.5 flex items-center justify-between">
                <span>Análisis Detallado de Errores e Hitos</span>
                <span className="text-xs font-mono font-medium lowercase text-slate-400 italic">
                  ({incorrectCount} {incorrectCount === 1 ? "fallo" : "fallos"} detectados)
                </span>
              </h5>

              <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                {QUESTIONS.map((q, qIdx) => {
                  const userAnswerIdx = selectedAnswers[qIdx];
                  const isCorrect = userAnswerIdx === q.correctAnswerIndex;

                  return (
                    <div 
                      key={q.id} 
                      className={`p-4 rounded-2xl border transition-colors ${
                        isCorrect 
                          ? "bg-emerald-50/40 border-emerald-100" 
                          : "bg-rose-50/40 border-rose-100"
                      }`}
                    >
                      <div className="flex items-start gap-2 justify-between">
                        <div className="flex items-start gap-2">
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          )}
                          <h6 className="font-bold text-xs sm:text-xs text-slate-800 leading-tight">
                            {q.id}. {q.text}
                          </h6>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isCorrect 
                            ? "bg-emerald-100 text-emerald-800" 
                            : "bg-rose-150 text-rose-800"
                        }`}>
                          {isCorrect ? "Correcta" : "Fallo"}
                        </span>
                      </div>

                      {/* Display what user clicked vs the true correct answer */}
                      <div className="mt-2.5 space-y-1 block text-xs">
                        <div className="flex items-center gap-1 text-[11px] text-slate-650">
                          <span className="font-medium">Tu respuesta:</span>
                          <span className={`font-semibold ${isCorrect ? "text-emerald-700" : "text-rose-700"}`}>
                            {q.options[userAnswerIdx]}
                          </span>
                        </div>

                        {!isCorrect && (
                          <div className="flex items-center gap-1 text-[11px] text-slate-650">
                            <span className="font-medium text-slate-500">Respuesta correcta obligada:</span>
                            <span className="font-semibold text-emerald-700">
                              {q.options[q.correctAnswerIndex]}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Educational Explanation Box */}
                      <div className="mt-3 bg-white border border-slate-200/55 p-3 rounded-xl flex items-start gap-2">
                        <Info className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                        <p className="text-[11px] text-slate-600 leading-normal">
                          {q.explanation}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Try again panel */}
            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                onClick={handleReset}
                className="px-5 py-2.5 bg-slate-120 hover:bg-slate-200 text-slate-700 hover:text-slate-850 font-bold text-xs rounded-xl transition flex items-center gap-2 cursor-pointer border border-slate-200/80"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reiniciar Concurso
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
