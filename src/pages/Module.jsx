import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MODULES, BADGES } from "../components/game/ModuleData";
import LecturePanel from "../components/game/LecturePanel";
import QuestionCard from "../components/game/QuestionCard";
import InlineLecture from "../components/game/InlineLecture";
import ScrewAlignmentGame from "../components/game/ScrewAlignmentGame";
import ModuleComplete from "../components/game/ModuleComplete";
import ProgressBar from "../components/game/ProgressBar";

export default function Module() {
  const params = new URLSearchParams(window.location.search);
  const moduleId = params.get("id");
  const moduleData = MODULES[moduleId];

  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [questionResults, setQuestionResults] = useState({});
  const [finished, setFinished] = useState(false);
  const [newBadges, setNewBadges] = useState([]);
  const [saving, setSaving] = useState(false);
  const [showReplayPrompt, setShowReplayPrompt] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      const u = await base44.auth.me();
      setUser(u);
      const records = await base44.entities.PlayerProgress.filter({ player_email: u.email });
      if (records.length > 0) {
        setProgress(records[0]);
        // Check if module is already completed
        if (records[0].modules_completed?.includes(moduleId)) {
          setShowReplayPrompt(true);
        }
        // Restore previous answers for this module
        if (records[0].answers?.[moduleId]) {
          const prevAnswers = {};
          records[0].answers[moduleId].forEach(a => {
            prevAnswers[a.qId] = a;
          });
          setQuestionResults(prevAnswers);
        }
      }
    };
    load();
  }, []);

  const handlePlayAgain = () => {
    setQuestionResults({});
    setShowReplayPrompt(false);
    setReviewMode(false);
    setCurrentStep(0);
  };

  const handleReview = () => {
    setShowReplayPrompt(false);
    setReviewMode(true);
  };

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentStep]);

  if (!moduleData) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <p className="text-slate-400">Module not found</p>
          <Link to={createPageUrl("Home")}>
            <Button className="mt-4 bg-emerald-600 hover:bg-slate-900">Go Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (showReplayPrompt) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-md w-full text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-2">Welcome Back!</h2>
          <p className="text-slate-400 mb-6">
            You've already completed {moduleData.title}. What would you like to do?
          </p>
          <div className="space-y-3">
            <Button
              onClick={handlePlayAgain}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              Play Again (Reset Answers)
            </Button>
            <Button
              onClick={handleReview}
              className="w-full bg-emerald-800 hover:bg-slate-900 text-white"
            >
              Review Completed Module
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  const content = moduleData.content;
  
  // Handle inline format (questions embedded in lectures)
  const questions = moduleData.useInlineFormat
    ? content.flatMap(c => c.type === "inline_lecture" ? c.sections.filter(s => s.type === "question") : [])
    : content.filter(c => c.type === "question");
  const totalQuestions = questions.length;
  const answeredCount = Object.values(questionResults).filter(r => r.correct !== undefined).length;
  const totalPossible = totalQuestions * moduleData.pointsPerQuestion;
  const currentScore = Object.values(questionResults)
    .filter(r => r.correct)
    .length * moduleData.pointsPerQuestion;

  const handleAnswer = async (result) => {
    if (reviewMode) return; // Don't update in review mode
    const newResults = { ...questionResults, [result.questionId]: result };
    setQuestionResults(newResults);

    // Check if all questions answered
    const allAnswered = questions.every(q => newResults[q.id]?.correct !== undefined);
    if (allAnswered) {
      // Small delay before showing completion
      setTimeout(() => finishModule(newResults), 1200);
    }
  };

  const finishModule = async (results) => {
    setSaving(true);
    const correctCount = Object.values(results).filter(r => r.correct).length;
    const moduleScore = correctCount * moduleData.pointsPerQuestion;
    const isPerfect = correctCount === totalQuestions;

    const earned = [];

    let existingProgress = progress;
    if (!existingProgress) {
      existingProgress = await base44.entities.PlayerProgress.create({
        player_email: user.email,
        player_name: user.full_name || user.email.split("@")[0],
        total_score: 0,
        modules_completed: [],
        module_scores: {},
        badges: [],
        answers: {},
      });
    }

    const prevModuleScore = existingProgress.module_scores?.[moduleId] || 0;
    const scoreDiff = moduleScore - prevModuleScore;

    const updatedModules = existingProgress.modules_completed?.includes(moduleId)
      ? existingProgress.modules_completed
      : [...(existingProgress.modules_completed || []), moduleId];

    const updatedBadges = [...(existingProgress.badges || [])];

    if (isPerfect && !updatedBadges.includes(moduleData.badgeId)) {
      updatedBadges.push(moduleData.badgeId);
      earned.push(moduleData.badgeId);
    }

    if (updatedModules.length === 4 && !updatedBadges.includes("all_complete")) {
      updatedBadges.push("all_complete");
      earned.push("all_complete");
    }

    const answersArr = Object.entries(results).map(([qId, r]) => ({
      qId,
      correct: r.correct,
      attempts: r.attempts,
    }));

    await base44.entities.PlayerProgress.update(existingProgress.id, {
      total_score: (existingProgress.total_score || 0) + Math.max(0, scoreDiff),
      modules_completed: updatedModules,
      module_scores: { ...(existingProgress.module_scores || {}), [moduleId]: moduleScore },
      badges: updatedBadges,
      answers: { ...(existingProgress.answers || {}), [moduleId]: answersArr },
    });

    setNewBadges(earned);
    setFinished(true);
    setSaving(false);
  };

  if (finished) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <ModuleComplete
          moduleData={moduleData}
          score={currentScore}
          totalPossible={totalPossible}
          newBadges={newBadges}
        />
      </div>
    );
  }

  // Split content into visible items based on step
  const visibleContent = content.slice(0, currentStep + 1);
  const currentItem = content[currentStep];
  const isLastStep = currentStep === content.length - 1;
  const canAdvance = currentItem?.type !== "question" || questionResults[currentItem.id]?.correct !== undefined;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between gap-4">
            <Link to={createPageUrl("Home")}>
              <Button size="sm" className="bg-emerald-600 hover:bg-slate-900 text-white gap-1.5">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Button>
            </Link>
            <div className="flex-1 max-w-xs">
              <ProgressBar
                current={currentStep + 1}
                total={content.length}
                color={`bg-gradient-to-r ${moduleData.color}`}
              />
            </div>
            <div className="text-sm font-semibold text-slate-300">
              {currentScore} <span className="text-slate-500 text-xs">pts</span>
            </div>
          </div>
        </div>
      </div>

      {/* Module Title */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <h1 className="text-xl sm:text-2xl font-bold text-white">{moduleData.title}</h1>
        <p className="text-sm text-slate-500 mt-1">{moduleData.subtitle}</p>
      </div>

      {/* Content Area — Side by side on large screens when question is active */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20" ref={contentRef}>
        {/* Show all previous content */}
        <div className="space-y-4 mb-4">
          {visibleContent.map((item, idx) => {
            if (idx === currentStep) return null; // Render current separately below
            if (item.type === "lecture") {
              return <LecturePanel key={idx} title={item.title} text={item.text} />;
            }
            if (item.type === "question") {
              return (
                <QuestionCard
                  key={item.id}
                  question={item}
                  onAnswer={() => {}}
                  alreadyAnswered={true}
                />
              );
            }
            return null;
          })}
        </div>

        {/* Current item - with side-by-side layout for questions */}
        <AnimatePresence mode="wait">
          {currentItem && (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
            >
              {currentItem.type === "inline_lecture" && (
                <InlineLecture
                  title={currentItem.title}
                  sections={currentItem.sections}
                  onAnswer={reviewMode ? () => {} : handleAnswer}
                  questionResults={questionResults}
                />
              )}
              {currentItem.type === "lecture" && (
                <LecturePanel title={currentItem.title} text={currentItem.text} />
              )}
              {currentItem.type === "question" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Show the previous lecture alongside the question */}
                  {currentStep > 0 && content[currentStep - 1]?.type === "lecture" && (
                    <div className="hidden lg:block opacity-70">
                      <LecturePanel
                        title={content[currentStep - 1].title}
                        text={content[currentStep - 1].text}
                      />
                    </div>
                  )}
                  <div className={currentStep > 0 && content[currentStep - 1]?.type === "lecture" ? "" : "lg:col-span-2 max-w-2xl mx-auto w-full"}>
                    <QuestionCard
                      question={currentItem}
                      onAnswer={handleAnswer}
                      alreadyAnswered={!!questionResults[currentItem.id]}
                    />
                  </div>
                </div>
              )}

              {/* Screw alignment interactive for robotics module */}
              {moduleId === "robotics" && currentItem.type === "lecture" && currentItem.title === "Accuracy Comparison" && (
                <div className="mt-4">
                  <ScrewAlignmentGame onComplete={(s) => {}} />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-center mt-8">
          {canAdvance && !isLastStep && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Button
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg gap-2"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          )}
          {canAdvance && isLastStep && !finished && !reviewMode && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Button
                onClick={() => {
                  const allAnswered = questions.every(q => questionResults[q.id]?.correct !== undefined);
                  if (allAnswered) finishModule(questionResults);
                }}
                disabled={saving}
                className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg gap-2"
              >
                {saving ? "Saving..." : "Finish Module"}
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}