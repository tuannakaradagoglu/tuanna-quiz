"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Sparkles, Heart, ArrowRight, UserCheck, Award, HelpCircle } from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Read previous full name if available
    const savedName = localStorage.getItem("tuanna_quiz_fullname") || localStorage.getItem("tuanna_quiz_username");
    if (savedName) {
      setFullName(savedName);
    }
    setIsLoaded(true);
  }, []);

  // Validation: Must contain both First Name and Last Name (at least 2 words, min 2 chars each)
  const nameParts = fullName.trim().split(/\s+/).filter(Boolean);
  const isValidFullName = nameParts.length >= 2 && nameParts.every((part) => part.length >= 2);

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidFullName) return;

    const trimmedFullName = fullName.trim();
    // Store full name & clear previous attempt
    localStorage.setItem("tuanna_quiz_fullname", trimmedFullName);
    localStorage.setItem("tuanna_quiz_username", trimmedFullName);
    localStorage.removeItem("tuanna_quiz_answers");
    
    router.push("/quiz");
  };

  if (!isLoaded) return null;

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Full-screen Background Image */}
      <div className="fixed inset-0 -z-20">
        <Image
          src="/quiz.jpg"
          alt="Tuanna Quiz Background"
          fill
          priority
          className="object-cover object-center scale-105 filter brightness-90"
        />
      </div>

      {/* Dark Ambient & Backdrop Blur Overlay */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-black/65 via-slate-950/80 to-black/90 backdrop-blur-[6px]" />

      {/* Main Content Container */}
      <div className="w-full max-w-xl mx-auto space-y-8 text-center animate-float my-auto">
        {/* Decorative Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-pink-500/30 text-pink-300 text-xs sm:text-sm font-medium shadow-lg shadow-pink-500/10">
          <Sparkles className="w-4 h-4 text-pink-400 animate-spin-slow" />
          <span>Tuanna Arkadaşlık Testi • 20 Özel Soru</span>
          <Heart className="w-4 h-4 text-pink-500 fill-pink-500/30" />
        </div>

        {/* Main Glass Header Card */}
        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/15 relative overflow-hidden shadow-2xl backdrop-blur-xl bg-slate-900/70">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500" />

          <div className="relative z-10 space-y-6">
            <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/30 transform hover:scale-105 transition-transform duration-300">
              <Heart className="w-9 h-9 sm:w-11 sm:h-11 text-white fill-white/20" />
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-purple-200">
                Tuanna'yı Ne Kadar Tanıyorsun?
              </h1>
              <p className="text-sm sm:text-base text-gray-300 max-w-md mx-auto leading-relaxed font-normal">
                20 soruluk özel test ile Tuanna hakkında bilmen gereken her şeyi ne kadar hatırlıyorsun? Adını ve soyadını gir, yarışmaya başla! 💖
              </p>
            </div>

            {/* Form Area */}
            <form onSubmit={handleStartQuiz} className="space-y-4 pt-4">
              <div className="relative max-w-md mx-auto text-left">
                <label htmlFor="user-fullname-input" className="block text-xs font-semibold text-pink-300 mb-1.5 ml-1">
                  Adınız ve Soyadınız:
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <input
                    id="user-fullname-input"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Örn: Ahmet Yılmaz"
                    maxLength={40}
                    required
                    className="w-full pl-11 pr-4 py-4 rounded-2xl bg-black/40 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500/60 focus:border-pink-500 text-base transition-all shadow-inner backdrop-blur-md"
                  />
                </div>
                {!isValidFullName && fullName.length > 0 && (
                  <p className="text-xs text-rose-400 mt-1.5 ml-1">
                    Lütfen hem adınızı hem de soyadınızı giriniz (En az 2 kelime).
                  </p>
                )}
              </div>

              <button
                id="start-quiz-btn"
                type="submit"
                disabled={!isValidFullName}
                className="w-full max-w-md mx-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg text-white bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:via-purple-500 hover:to-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 shadow-xl shadow-purple-600/30 hover:shadow-purple-500/50 active:scale-[0.98]"
              >
                <span>Quize Başla</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {/* Features info icons */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white/10 text-xs text-gray-400">
              <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-white/[0.03]">
                <HelpCircle className="w-4 h-4 text-pink-400" />
                <span>20 Detay Soru</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-white/[0.03]">
                <Award className="w-4 h-4 text-purple-400" />
                <span>100 Üzerinden Puan</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-white/[0.03]">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Skor Tablosu</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
