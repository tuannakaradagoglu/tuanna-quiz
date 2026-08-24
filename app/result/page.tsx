"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/data/questions";
import confetti from "canvas-confetti";
import {
  Trophy,
  RotateCcw,
  Share2,
  CheckCircle,
  XCircle,
  Sparkles,
  Award,
  Heart,
  Check,
} from "lucide-react";

export default function ResultPage() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const savedName = localStorage.getItem("tuanna_quiz_username");
    const savedAnswersStr = localStorage.getItem("tuanna_quiz_answers");

    if (!savedName || !savedAnswersStr) {
      router.push("/");
      return;
    }

    setUserName(savedName);
    try {
      const parsed = JSON.parse(savedAnswersStr);
      setUserAnswers(parsed);
    } catch (e) {
      console.error(e);
      router.push("/");
      return;
    }
    setIsLoaded(true);
  }, [router]);

  useEffect(() => {
    if (isLoaded) {
      // Trigger canvas-confetti fireworks
      const score = userAnswers.reduce((acc, ans, idx) => {
        return ans === QUESTIONS[idx]?.correctAnswer ? acc + 1 : acc;
      }, 0);
      const percentage = (score / QUESTIONS.length) * 100;

      if (percentage >= 50) {
        // High score confetti stream
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const interval: NodeJS.Timeout = setInterval(() => {
          const timeLeft = animationEnd - Date.now();
          if (timeLeft <= 0) {
            return clearInterval(interval);
          }
          const particleCount = 50 * (timeLeft / duration);
          confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          });
          confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          });
        }, 250);
      }
    }
  }, [isLoaded, userAnswers]);

  if (!isLoaded) return null;

  const totalQuestions = QUESTIONS.length;
  const correctCount = userAnswers.reduce((acc, ans, idx) => {
    return ans === QUESTIONS[idx]?.correctAnswer ? acc + 1 : acc;
  }, 0);
  const scorePercentage = Math.round((correctCount / totalQuestions) * 100);

  // Dynamic feedback badge & message based on score percentage
  let feedbackMessage = "";
  let feedbackBadge = "";
  let badgeGradient = "";

  if (scorePercentage >= 80) {
    feedbackMessage = "İnanılmaz! Tuanna'yı kendisinden bile daha iyi tanıyorsun! 🏆";
    feedbackBadge = "En Yakın Dost ⭐";
    badgeGradient = "from-amber-400 via-pink-500 to-purple-500";
  } else if (scorePercentage >= 50) {
    feedbackMessage = "Fena değil! Gerçek bir arkadaşsın ama öğrenecek birkaç detay daha var. 😊";
    feedbackBadge = "İyi Arkadaş 👍";
    badgeGradient = "from-blue-400 via-indigo-500 to-purple-500";
  } else {
    feedbackMessage = "Tuanna ile daha fazla vakit geçirmen gerekiyor! 😅";
    feedbackBadge = "Yeni Tanışanlar 👀";
    badgeGradient = "from-purple-400 to-pink-600";
  }

  const handleRetake = () => {
    localStorage.removeItem("tuanna_quiz_answers");
    router.push("/quiz");
  };

  const handleShare = () => {
    const text = `${userName}, Tuanna Quiz'inde %${scorePercentage} puan aldı! 💖 Sen Tuanna'yı ne kadar tanıyorsun?`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } else {
      alert(text);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8 animate-float">
      {/* Top Score Showcase Card */}
      <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden text-center shadow-2xl space-y-6">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500" />

        {/* Trophy Icon & Badge */}
        <div className="relative inline-block">
          <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-3xl bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-pink-500/30 transform hover:scale-105 transition-transform duration-300">
            <Trophy className="w-12 h-12 sm:w-14 sm:h-14 text-amber-300 drop-shadow-md" />
          </div>
          <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-extrabold text-white bg-gradient-to-r ${badgeGradient} shadow-md border border-white/20 uppercase tracking-wider whitespace-nowrap`}>
            {feedbackBadge}
          </span>
        </div>

        {/* User Name & Score Numbers */}
        <div className="space-y-2 pt-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Tebrikler, <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-300">{userName}</span>!
          </h1>
          <div className="flex items-center justify-center gap-4 text-gray-200">
            <div className="glass-card px-5 py-2.5 rounded-2xl border border-white/10">
              <span className="text-xs text-gray-400 block">Doğru Cevap</span>
              <span className="text-xl sm:text-2xl font-black text-emerald-400">{correctCount} / {totalQuestions}</span>
            </div>
            <div className="glass-card px-5 py-2.5 rounded-2xl border border-white/10">
              <span className="text-xs text-gray-400 block">Başarı Puanı</span>
              <span className="text-xl sm:text-2xl font-black text-pink-400">%{scorePercentage}</span>
            </div>
          </div>
        </div>

        {/* Feedback Quote */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 max-w-lg mx-auto">
          <p className="text-base sm:text-lg font-medium text-pink-200 leading-relaxed">
            "{feedbackMessage}"
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={handleRetake}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 transition-all shadow-lg shadow-pink-600/25 active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tekrar Dene</span>
          </button>

          <button
            onClick={handleShare}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl font-bold text-sm text-gray-200 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all shadow-md active:scale-95 relative"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">Bağlantı Kopyalandı!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-purple-400" />
                <span>Bağlantıyı Paylaş</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Detailed Q&A Breakdown */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-pink-400" />
            <span>Soru Detayları ve Cevap Analizi</span>
          </h3>
          <span className="text-xs text-gray-400">Doğru vs Seninkiler</span>
        </div>

        <div className="space-y-4">
          {QUESTIONS.map((q, idx) => {
            const userChoice = userAnswers[idx];
            const isCorrect = userChoice === q.correctAnswer;

            return (
              <div
                key={q.id}
                className={`glass-card rounded-2xl p-5 border transition-all ${
                  isCorrect
                    ? "border-emerald-500/30 bg-emerald-950/10"
                    : "border-rose-500/30 bg-rose-950/10"
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Soru {idx + 1} • {q.category}
                    </span>
                    <h4 className="text-base font-semibold text-white">
                      {q.question}
                    </h4>
                  </div>
                  {isCorrect ? (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold shrink-0 border border-emerald-500/30">
                      <CheckCircle className="w-4 h-4" />
                      <span>Doğru</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 text-xs font-bold shrink-0 border border-rose-500/30">
                      <XCircle className="w-4 h-4" />
                      <span>Yanlış</span>
                    </div>
                  )}
                </div>

                {/* Choices breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs sm:text-sm">
                  <div className={`p-3 rounded-xl border ${
                    isCorrect
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
                      : "bg-rose-500/10 border-rose-500/30 text-rose-200"
                  }`}>
                    <span className="text-gray-400 block text-[11px] font-medium uppercase mb-0.5">Senin Cevabın:</span>
                    <span className="font-semibold">
                      {userChoice !== undefined ? q.options[userChoice] : "Cevaplanmadı"}
                    </span>
                  </div>

                  {!isCorrect && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200">
                      <span className="text-emerald-400 block text-[11px] font-medium uppercase mb-0.5">Doğru Cevap:</span>
                      <span className="font-semibold">
                        {q.options[q.correctAnswer]}
                      </span>
                    </div>
                  )}
                </div>

                {/* Explanation note */}
                <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-2 text-xs text-gray-400">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{q.explanation}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function randomInRange(min: number, max: number) {
  return Math.random() * (max - min) + min;
}
