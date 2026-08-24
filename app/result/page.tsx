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
  Check,
  Bot,
  Users,
  Calendar,
} from "lucide-react";

interface LeaderboardEntry {
  id: string;
  fullName: string;
  score: number; // Out of 100
  correctCount: number; // Out of 20
  percentage: number;
  date: string;
}

export default function ResultPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoadingLeaderboard, setIsLoadingLeaderboard] = useState(true);

  useEffect(() => {
    const savedName =
      localStorage.getItem("tuanna_quiz_fullname") ||
      localStorage.getItem("tuanna_quiz_username");
    const savedAnswersStr = localStorage.getItem("tuanna_quiz_answers");

    if (!savedName || !savedAnswersStr) {
      router.push("/");
      return;
    }

    setFullName(savedName);
    try {
      const parsed = JSON.parse(savedAnswersStr);
      if (Array.isArray(parsed)) {
        setUserAnswers(parsed);
      } else {
        router.push("/");
        return;
      }
    } catch (e) {
      console.error(e);
      router.push("/");
      return;
    }

    setIsLoaded(true);
  }, [router]);

  // Sync score with global API leaderboard & record entry
  useEffect(() => {
    if (!isLoaded || userAnswers.length === 0) return;

    const totalQuestions = QUESTIONS.length; // 20
    const correctCount = userAnswers.reduce((acc, ans, idx) => {
      return ans === QUESTIONS[idx]?.correctAnswer ? acc + 1 : acc;
    }, 0);
    const score = correctCount * 5; // Out of 100
    const percentage = Math.round((correctCount / totalQuestions) * 100);

    const sessionKey = `saved_score_${fullName}_${userAnswers.join(",")}`;
    const alreadySaved = sessionStorage.getItem(sessionKey);
    const dateFormatted = new Date().toLocaleDateString("tr-TR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const syncGlobalLeaderboard = async () => {
      setIsLoadingLeaderboard(true);
      try {
        if (!alreadySaved) {
          // Post score to Global Leaderboard API
          const response = await fetch("/api/leaderboard", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              fullName,
              score,
              correctCount,
              percentage,
              date: dateFormatted,
            }),
          });
          const data = await response.json();
          if (data.success && Array.isArray(data.leaderboard)) {
            setLeaderboard(data.leaderboard);
            localStorage.setItem(
              "tuanna_quiz_leaderboard",
              JSON.stringify(data.leaderboard)
            );
            sessionStorage.setItem(sessionKey, "true");
          }
        } else {
          // Fetch existing Global Leaderboard
          const response = await fetch("/api/leaderboard");
          const data = await response.json();
          if (data.success && Array.isArray(data.leaderboard)) {
            setLeaderboard(data.leaderboard);
            localStorage.setItem(
              "tuanna_quiz_leaderboard",
              JSON.stringify(data.leaderboard)
            );
          }
        }
      } catch (err) {
        console.error("Leaderboard API Sync Error:", err);
        // Fallback to local storage
        const localStr = localStorage.getItem("tuanna_quiz_leaderboard");
        if (localStr) {
          try {
            const parsed = JSON.parse(localStr);
            if (Array.isArray(parsed)) setLeaderboard(parsed);
          } catch (e) {
            console.error(e);
          }
        }
      } finally {
        setIsLoadingLeaderboard(false);
      }
    };

    syncGlobalLeaderboard();

    // Fire confetti for scores >= 50
    if (percentage >= 50) {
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
  }, [isLoaded, userAnswers, fullName]);

  if (!isLoaded) return null;

  const totalQuestions = QUESTIONS.length;
  const correctCount = userAnswers.reduce((acc, ans, idx) => {
    return ans === QUESTIONS[idx]?.correctAnswer ? acc + 1 : acc;
  }, 0);
  const totalScore = correctCount * 5; // Out of 100
  const scorePercentage = Math.round((correctCount / totalQuestions) * 100);

  // Dynamic feedback badge
  let feedbackBadge = "";
  let badgeGradient = "";

  if (scorePercentage >= 85) {
    feedbackBadge = "Tuanna'nın Sağ Kolu 🏆";
    badgeGradient = "from-amber-400 via-pink-500 to-purple-500";
  } else if (scorePercentage >= 60) {
    feedbackBadge = "Sadık Arkadaş 😊";
    badgeGradient = "from-blue-400 via-indigo-500 to-purple-500";
  } else {
    feedbackBadge = "Stajyer Arkadaş 😅";
    badgeGradient = "from-purple-400 to-pink-600";
  }

  // Generate Witty AI Comment
  const aiComment = generateAiComment(fullName, userAnswers, QUESTIONS);

  const handleRetake = () => {
    localStorage.removeItem("tuanna_quiz_answers");
    router.push("/quiz");
  };

  const handleShare = () => {
    const text = `${fullName}, Tuanna Quiz'inde 100 üzerinden ${totalScore} puan aldı! 💖 Sen Tuanna'yı ne kadar tanıyorsun?`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } else {
      alert(text);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8 animate-float pb-12">
      {/* Top Score Showcase Card */}
      <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden text-center shadow-2xl space-y-6">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500" />

        {/* Trophy Icon & Badge */}
        <div className="relative inline-block">
          <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-3xl bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-pink-500/30 transform hover:scale-105 transition-transform duration-300">
            <Trophy className="w-12 h-12 sm:w-14 sm:h-14 text-amber-300 drop-shadow-md" />
          </div>
          <span
            className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-extrabold text-white bg-gradient-to-r ${badgeGradient} shadow-md border border-white/20 uppercase tracking-wider whitespace-nowrap`}
          >
            {feedbackBadge}
          </span>
        </div>

        {/* User Name & Score Numbers */}
        <div className="space-y-3 pt-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Tebrikler,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-300">
              {fullName}
            </span>
            !
          </h1>
          <div className="flex items-center justify-center gap-4 text-gray-200">
            <div className="glass-card px-5 py-2.5 rounded-2xl border border-white/10">
              <span className="text-xs text-gray-400 block">Doğru Cevap</span>
              <span className="text-xl sm:text-2xl font-black text-emerald-400">
                {correctCount} / {totalQuestions}
              </span>
            </div>
            <div className="glass-card px-5 py-2.5 rounded-2xl border border-white/10">
              <span className="text-xs text-gray-400 block">Toplam Puan</span>
              <span className="text-xl sm:text-2xl font-black text-pink-400">
                {totalScore} / 100
              </span>
            </div>
          </div>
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

      {/* 🤖 Tuanna AI Analizi Section */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-pink-500/30 relative overflow-hidden bg-gradient-to-br from-pink-950/20 via-purple-950/20 to-indigo-950/20 shadow-xl space-y-4">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-600 text-white shadow-md">
            <Bot className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              🤖 Tuanna AI Değerlendirmesi
            </h3>
            <p className="text-xs text-pink-300">Gelişmiş Yapay Zekâ Analiz Baloncuğu</p>
          </div>
        </div>

        <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-gray-200 leading-relaxed text-sm sm:text-base font-medium relative">
          <div className="absolute -top-2.5 left-8 w-4 h-4 bg-white/5 border-t border-l border-white/10 rotate-45" />
          <p className="italic">"{aiComment}"</p>
        </div>
      </div>

      {/* 🏆 Leaderboard / Geçmiş Çözenler Tablosu */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/20 border border-amber-500/30 text-amber-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">🏆 Skor Tablosu</h3>
              <p className="text-xs text-gray-400">Tuanna Quiz'i Tamamlayan En İyi Skorlar</p>
            </div>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-gray-300 font-semibold">
            {leaderboard.length} Katılımcı
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4">Sıra</th>
                <th className="py-3 px-4">Ad Soyad</th>
                <th className="py-3 px-4 text-center">Doğru</th>
                <th className="py-3 px-4 text-center">Puan</th>
                <th className="py-3 px-4 text-right">Tarih</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {leaderboard.map((entry, index) => {
                const isCurrent = entry.fullName === fullName;
                let rankBadge = `${index + 1}`;
                if (index === 0) rankBadge = "🥇 1";
                if (index === 1) rankBadge = "🥈 2";
                if (index === 2) rankBadge = "🥉 3";

                return (
                  <tr
                    key={entry.id}
                    className={`transition-colors ${
                      isCurrent
                        ? "bg-pink-500/15 font-semibold text-white"
                        : "hover:bg-white/[0.02] text-gray-300"
                    }`}
                  >
                    <td className="py-3.5 px-4 font-bold text-xs sm:text-sm">
                      {rankBadge}
                    </td>
                    <td className="py-3.5 px-4 flex items-center gap-2">
                      <span>{entry.fullName}</span>
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded-md bg-pink-500 text-[10px] text-white font-bold uppercase">
                          Sen
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-center text-gray-300">
                      {entry.correctCount} / 20
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-pink-400">
                      {entry.score}
                    </td>
                    <td className="py-3.5 px-4 text-right text-xs text-gray-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {entry.date}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Q&A Breakdown */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-pink-400" />
            <span>20 Soru Detaylı Cevap Analizi</span>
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
                      Soru {idx + 1} • {q.category} (5 Puan)
                    </span>
                    <h4 className="text-base font-semibold text-white">
                      {q.question}
                    </h4>
                  </div>
                  {isCorrect ? (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold shrink-0 border border-emerald-500/30">
                      <CheckCircle className="w-4 h-4" />
                      <span>+5 Puan</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 text-xs font-bold shrink-0 border border-rose-500/30">
                      <XCircle className="w-4 h-4" />
                      <span>0 Puan</span>
                    </div>
                  )}
                </div>

                {/* Choices breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs sm:text-sm">
                  <div
                    className={`p-3 rounded-xl border ${
                      isCorrect
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
                        : "bg-rose-500/10 border-rose-500/30 text-rose-200"
                    }`}
                  >
                    <span className="text-gray-400 block text-[11px] font-medium uppercase mb-0.5">
                      Senin Cevabın:
                    </span>
                    <span className="font-semibold">
                      {userChoice !== undefined ? q.options[userChoice] : "Cevaplanmadı"}
                    </span>
                  </div>

                  {!isCorrect && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200">
                      <span className="text-emerald-400 block text-[11px] font-medium uppercase mb-0.5">
                        Doğru Cevap:
                      </span>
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

function generateAiComment(
  fullName: string,
  userAnswers: number[],
  questions: typeof QUESTIONS
) {
  const score = userAnswers.reduce(
    (acc, ans, idx) => (ans === questions[idx]?.correctAnswer ? acc + 1 : acc),
    0
  );
  const totalScore = score * 5;

  const qSevval = userAnswers[0] === questions[0].correctAnswer;
  const qSezen = userAnswers[2] === questions[2].correctAnswer;
  const qTatli = userAnswers[3] === questions[3].correctAnswer;
  const qTeyze = userAnswers[7] === questions[7].correctAnswer;
  const qMaserati = userAnswers[17] === questions[17].correctAnswer;
  const qKv = userAnswers[19] === questions[19].correctAnswer;

  const knownHighlights: string[] = [];
  if (qSezen || qTatli) knownHighlights.push("Sezen Aksu ve Keskin Bıçak zevkini");
  if (qKv) knownHighlights.push("her yaz bıkmadan izlediği Kurtlar Vadisi detayını");
  if (qSevval) knownHighlights.push("bebeklik arkadaşı Şevval'i");
  if (qMaserati) knownHighlights.push("Maserati araç hayalini");

  const missedHighlights: string[] = [];
  if (!qTeyze) missedHighlights.push("teyzeleri");
  if (!qKv) missedHighlights.push("Kurtlar Vadisi ritüelini");
  if (!qSezen) missedHighlights.push("Sezen Aksu sevgisini");
  if (!qMaserati) missedHighlights.push("Maserati tutkusunu");

  if (totalScore >= 85) {
    return `Sevgili ${fullName}, 100 üzerinden ${totalScore} puan alarak Tuanna'yı adeta kendisinden bile daha iyi bildiğini kanıtladın! ${
      knownHighlights.length
        ? knownHighlights.join(", ") + " gibi en hassas noktaları tam isabet bildin."
        : ""
    } Sen kesinlikle Tuanna'nın hayatındaki 1. derece sırdaş ve en yakın arkadaş kadrosundasın! 🏆✨`;
  } else if (totalScore >= 60) {
    return `Selam ${fullName}! ${totalScore} puanla gayet başarılı bir performans gösterdin. ${
      knownHighlights.length
        ? knownHighlights.join(" ve ") + " konularında tam puan kaptın."
        : ""
    } ${
      missedHighlights.length
        ? "Fakat " +
          missedHighlights.join(" ve ") +
          " detaylarında biraz çuvalladın."
        : ""
    } Tuanna ile en kısa sürede bir kahve içip dedikodu tazelemen şart! 😉☕`;
  } else {
    return `Eyvah ${fullName}! ${totalScore} puan biraz düşük kaldı... ${
      missedHighlights.length
        ? missedHighlights.join(" ve ") + " gibi sorular seni biraz zorlamış."
        : "Neyse ki arkadaşlık puanla ölçülmez!"
    } Acilen Tuanna'ya bir yemek ısmarlamalı ve eksik dersleri tamamlama kampına girmelisin! 😅🍕`;
  }
}

function randomInRange(min: number, max: number) {
  return Math.random() * (max - min) + min;
}
