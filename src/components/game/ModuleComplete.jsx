import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Award, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { BADGES } from "./ModuleData";

export default function ModuleComplete({ moduleData, score, totalPossible, perfectBadge, newBadges = [] }) {
  const percentage = totalPossible > 0 ? Math.round((score / totalPossible) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-[60vh] flex items-center justify-center p-6"
    >
      <div className="max-w-md w-full text-center space-y-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-amber-100 to-yellow-200 flex items-center justify-center text-4xl shadow-lg"
        >
          {percentage === 100 ? "🏆" : percentage >= 60 ? "⭐" : "📚"}
        </motion.div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900">Module Complete!</h2>
          <p className="text-slate-500 mt-1">{moduleData.title}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Your Score</span>
            <span className="text-2xl font-bold text-slate-900">{score} / {totalPossible} pts</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className={`h-full rounded-full ${
                percentage === 100 ? "bg-emerald-500" : percentage >= 60 ? "bg-blue-500" : "bg-amber-500"
              }`}
            />
          </div>
          <p className="text-xs text-slate-400">{percentage}% accuracy</p>
        </div>

        {newBadges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="space-y-3"
          >
            <p className="text-sm font-semibold text-slate-700 flex items-center justify-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              Badges Earned!
            </p>
            <div className="flex justify-center gap-3">
              {newBadges.map((badgeId) => {
                const badge = BADGES[badgeId];
                if (!badge) return null;
                return (
                  <div key={badgeId} className="flex flex-col items-center gap-1">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-100 border border-amber-200 flex items-center justify-center text-2xl">
                      {badge.icon}
                    </div>
                    <span className="text-xs font-medium text-slate-600">{badge.name}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        <Link to={createPageUrl("Home")}>
          <Button variant="outline" className="gap-2 mt-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}