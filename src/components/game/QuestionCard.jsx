import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function QuestionCard({ question, onAnswer, alreadyAnswered, compact = false }) {
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [attempt, setAttempt] = useState(1);
  const [canRetry, setCanRetry] = useState(false);
  const [locked, setLocked] = useState(false);

  React.useEffect(() => {
    if (alreadyAnswered) {
      setLocked(true);
      setShowResult(true);
      setIsCorrect(true);
      setSelected(question.correctIndex);
    }
  }, [alreadyAnswered]);

  const handleSelect = (index) => {
    if (locked) return;
    setSelected(index);
  };

  const handleSubmit = () => {
    if (selected === null || locked) return;
    const correct = selected === question.correctIndex;
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setLocked(true);
      onAnswer({ questionId: question.id, correct: true, attempts: attempt });
    } else if (attempt === 1) {
      setCanRetry(true);
    } else {
      setLocked(true);
      onAnswer({ questionId: question.id, correct: false, attempts: attempt });
    }
  };

  const handleRetry = () => {
    setShowResult(false);
    setTimeout(() => {
      setSelected(null);
      setIsCorrect(false);
      setCanRetry(false);
      setAttempt(2);
    }, 150);
  };

  const optionLetters = ["A", "B", "C", "D"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={compact ? "bg-slate-800 rounded-xl border border-slate-700 p-6" : "bg-slate-800 rounded-2xl border border-slate-700 shadow-sm overflow-hidden"}
    >
      {!compact && (
        <div className="px-6 py-4 border-b border-slate-700 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <h3 className="text-sm font-semibold text-emerald-400">Knowledge Check</h3>
          {attempt === 2 && !locked && (
            <span className="ml-auto text-xs bg-amber-900/50 text-amber-400 px-2 py-1 rounded-full font-medium">
              Second Attempt
            </span>
          )}
        </div>
      )}

      <div className={compact ? "space-y-4" : "px-6 py-5 space-y-4"}>
        <p className="text-sm font-medium text-slate-100 leading-relaxed">
          {question.question}
        </p>

        {question.image && (
          <div className="rounded-xl overflow-hidden border border-slate-700">
            <img src={question.image} alt="Medical scan" className="w-full h-auto" />
          </div>
        )}

        <div className="space-y-2">
          {question.options.map((option, idx) => {
            let optStyle = "border-slate-700 bg-slate-900 hover:border-slate-600 hover:bg-slate-800 cursor-pointer";
            
            if (selected === idx && !showResult) {
              optStyle = "border-emerald-500 bg-slate-700 ring-2 ring-emerald-900/50 cursor-pointer";
            }
            if (showResult && idx === question.correctIndex) {
              optStyle = "border-emerald-600 bg-emerald-900/50 ring-2 ring-emerald-700";
            }
            if (showResult && selected === idx && idx !== question.correctIndex) {
              optStyle = "border-red-600 bg-red-900/50 ring-2 ring-red-700";
            }
            if (locked && idx !== question.correctIndex && idx !== selected) {
              optStyle = "border-slate-800 bg-slate-950 opacity-50";
            }

            return (
              <motion.button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={locked}
                whileTap={!locked ? { scale: 0.98 } : {}}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-center gap-3 ${optStyle}`}
              >
                <span className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 flex-shrink-0">
                  {optionLetters[idx]}
                </span>
                <span className="text-sm text-slate-200">{option}</span>
                {showResult && idx === question.correctIndex && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 ml-auto flex-shrink-0" />
                )}
                {showResult && selected === idx && idx !== question.correctIndex && (
                  <XCircle className="w-5 h-5 text-red-400 ml-auto flex-shrink-0" />
                )}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className={`rounded-xl p-4 text-sm ${
                isCorrect 
                  ? "bg-emerald-900/30 border border-emerald-700 text-emerald-100" 
                  : "bg-amber-900/30 border border-amber-700 text-amber-100"
              }`}
            >
              <p className="font-semibold mb-1">
                {isCorrect ? "✓ Correct!" : canRetry ? "✗ Not quite — you get one more try!" : "✗ Incorrect"}
              </p>
              {(isCorrect || !canRetry) && (
                <p className="text-xs leading-relaxed opacity-80">{question.explanation}</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-end gap-2">
          {canRetry && !locked && (
            <Button
              onClick={handleRetry}
              size="sm"
              className="gap-2 bg-amber-700 hover:bg-amber-800 text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Try Again
            </Button>
          )}
          {!showResult && (
            <Button
              onClick={handleSubmit}
              disabled={selected === null}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              Submit Answer
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}