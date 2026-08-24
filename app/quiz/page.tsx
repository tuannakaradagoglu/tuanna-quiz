"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/data/questions";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, HelpCircle } from "lucide-react";

export default function QuizPage() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedName = localStorage.getItem("tuanna_quiz_fullname") || localStorage.getItem("tuanna_quiz_username");
    if (!savedName) {
      router.push("/");
      return;
    }
    setUserName(savedName);

    // Read stored answers if user was in progress
    const savedAnswersStr = localStorage.getItem("tuanna_quiz_answers");
    if (savedAnswersStr) {
      try {
        const parsed = JSON.parse(savedAnswersStr);
        if (Array.isArray(parsed)) {
          setUserAnswers(parsed);
          if (parsed[currentIndex] !== undefined) {
            setSelectedOption(parsed[currentIndex]);
          }
        }
      } catch (err) {
        console.error("Failed to parse saved answers", err);
      }
    }
    setIsLoaded(true);
  }, [router, currentIndex]);

  // Sync selectedOption state when step changes
  useEffect(() => {
    if (userAnswers[currentIndex] !== undefined) {
      setSelectedOption(userAnswers[currentIndex]);
    } else {
      setSelectedOption(null);
    }
  }, [currentIndex, userAnswers]);

  if (!isLoaded) return null;

  const currentQuestion = QUESTIONS[currentIndex];
  const totalQuestions = QUESTIONS.length; // 20
  const progressPercentage = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const optionLabels = ["A", "B", "C", "D"];

  const handleSelectOption = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    const updated = [...userAnswers];
    updated[currentIndex] = optionIndex;
    setUserAnswers(updated);
    localStorage.setItem("tuanna_quiz_answers", JSON.stringify(updated));
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Finished all 20 questions -> Save and go to results
      localStorage.setItem("tuanna_quiz_answers", JSON.stringify(userAnswers));
      router.push("/result");
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Header Info Bar */}
      <div className="flex items-center justify-between px-2 text-sm text-gray-300">
        <div className="flex items-center gap-2 font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-ping" />
          <span>Yarışmacı: <strong className="text-white font-semibold">{userName}</strong></span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full glass-card border border-white/10 text-xs font-semibold text-purple-300">
          <Sparkles className="w-3.5 h-3.5 text-pink-400" />
          <span>Kategori: {currentQuestion.category}</span>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-2">
        <div className="flex justify-between items-center text-xs font-semibold">
          <span className="text-gray-300">İlerleme Durumu (Her soru 5 Puan)</span>
          <span className="text-pink-400 font-bold">{currentIndex + 1} / {totalQuestions} (%{progressPercentage})</span>
        </div>
        <div className="w-full bg-white/5 rounded-full h-3 p-0.5 border border-white/5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 h-full rounded-full transition-all duration-500 ease-out shadow-sm shadow-pink-500/50"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden shadow-2xl space-y-6">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-500/30 text-pink-400 shrink-0">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-pink-400">
              Soru #{currentQuestion.id} / {totalQuestions}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {currentQuestion.question}
            </h2>
          </div>
        </div>

        {/* Options List */}
        <div className="space-y-3 pt-2">
          {currentQuestion.options.map((optionText, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-2xl flex items-center justify-between gap-4 transition-all duration-200 ${
                  isSelected ? "glass-option-selected" : "glass-option text-gray-200"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm transition-colors ${
                      isSelected
                        ? "bg-pink-500 text-white shadow-md shadow-pink-500/40"
                        : "bg-white/10 text-gray-300 border border-white/10"
                    }`}
                  >
                    {optionLabels[idx]}
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-relaxed">
                    {optionText}
                  </span>
                </div>
                {isSelected && (
                  <CheckCircle2 className="w-5 h-5 text-pink-400 shrink-0 animate-bounce-short" />
                )}
              </button>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-white/10 gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Önceki</span>
          </button>

          <button
            onClick={handleNext}
            disabled={selectedOption === null}
            className="flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-600/30 hover:shadow-purple-500/50 active:scale-95"
          >
            <span>
              {currentIndex === totalQuestions - 1 ? "Sonuçları Gör 🎉" : "Sonraki Soru"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
