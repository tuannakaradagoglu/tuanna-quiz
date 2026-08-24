"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Heart, ArrowRight, User, Award, HelpCircle } from "lucide-react";

export default function HomePage() {
  const router = Router();
  const [name, setName] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Read previous name if available
    const savedName = localStorage.getItem("tuanna_quiz_username");
    if (savedName) {
      setName(savedName);
    }
    setIsLoaded(true);
  }, []);

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length < 2) return;

    // Store username & clear previous quiz state
    localStorage.setItem("tuanna_quiz_username", trimmedName);
    localStorage.removeItem("tuanna_quiz_answers");
    
    router.push("/quiz");
  };

  if (!isLoaded) return null;

  return (
    <div className="w-full max-w-xl mx-auto space-y-8 text-center animate-float">
      {/* Decorative Pill Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-pink-500/30 text-pink-300 text-xs sm:text-sm font-medium shadow-lg shadow-pink-500/10">
        <Sparkles className="w-4 h-4 text-pink-400 animate-spin-slow" />
        <span>Eğlenceli Arkadaşlık Testi • 10 Soru</span>
        <Heart className="w-4 h-4 text-pink-500 fill-pink-500/30" />
      </div>

      {/* Main Glass Header Card */}
      <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden shadow-2xl">
        {/* Top glowing ambient gradient line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500" />

        <div className="relative z-10 space-y-6">
          <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/30 transform hover:scale-105 transition-transform duration-300">
            <Heart className="w-9 h-9 sm:w-11 sm:h-11 text-white fill-white/20" />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-purple-200">
              Tuanna'yı Ne Kadar Tanıyorsun?
            </h1>
            <p className="text-sm sm:text-base text-gray-300 max-w-md mx-auto leading-relaxed">
              Bakalım en yakın arkadaşları arasında Tuanna'yı en iyi tanıyan sen misin? İsmini gir ve hemen başla! 💫
            </p>
          </div>

          {/* Form Area */}
          <form onSubmit={handleStartQuiz} className="space-y-4 pt-4">
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <User className="w-5 h-5" />
              </div>
              <input
                id="user-name-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Adın veya Rumuzun..."
                maxLength={30}
                required
                className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white/5 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500 text-base transition-all shadow-inner"
              />
            </div>

            <button
              id="start-quiz-btn"
              type="submit"
              disabled={name.trim().length < 2}
              className="w-full max-w-md mx-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg text-white bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:via-purple-500 hover:to-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-xl shadow-purple-600/30 hover:shadow-purple-500/50 active:scale-[0.98]"
            >
              <span>Quize Başla</span>
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Features info icons */}
          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white/10 text-xs text-gray-400">
            <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-white/[0.02]">
              <HelpCircle className="w-4 h-4 text-pink-400" />
              <span>10 Özel Soru</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-white/[0.02]">
              <Award className="w-4 h-4 text-purple-400" />
              <span>Skor Karnesi</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-white/[0.02]">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Canlı Efektler</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Router() {
  return useRouter();
}
