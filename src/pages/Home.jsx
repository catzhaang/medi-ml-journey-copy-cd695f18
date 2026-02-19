import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Scan, Bot, Brain, Database, Trophy, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MODULES, BADGES } from "../components/game/ModuleData";
import BadgeDisplay from "../components/game/BadgeDisplay";
import ProgressBar from "../components/game/ProgressBar";

const ICON_MAP = { Scan, Bot, Brain, Database };

export default function Home() {
  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const u = await base44.auth.me();
      setUser(u);
      const records = await base44.entities.PlayerProgress.filter({ player_email: u.email });
      if (records.length > 0) setProgress(records[0]);
      setLoading(false);
    };
    load();
  }, []);

  const moduleKeys = Object.keys(MODULES);
  const completedCount = progress?.modules_completed?.length || 0;
  const totalScore = progress?.total_score || 0;
  const badges = progress?.badges || [];

  const moduleEntries = moduleKeys.map((key) => {
    const mod = MODULES[key];
    const isCompleted = progress?.modules_completed?.includes(key);
    const moduleScore = progress?.module_scores?.[key] || 0;
    const Icon = ICON_MAP[mod.icon] || Star;
    return { key, mod, isCompleted, moduleScore, Icon };
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto px-6 pt-16 pb-10 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/30 mb-6"
          >
            <Brain className="w-8 h-8 text-white" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-white"
          >
            Introduction to Medical Imaging
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 mt-3 max-w-lg mx-auto text-sm md:text-base"
          >
            Learn about machine learning in medical imaging through interactive modules and earn badges.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5"
          >
            <Link to={createPageUrl("Leaderboard")}>
              <Button className="bg-emerald-600 hover:bg-slate-900 text-white gap-2">
                <Trophy className="w-4 h-4" />
                View Leaderboard
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Progress Card */}
      <div className="max-w-4xl mx-auto px-6 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400" />
                Your Progress
              </h2>
              <p className="text-slate-400 text-xs mt-0.5">
                {loading ? "Loading..." : completedCount === 4 ? "All modules complete! 🎉" : `Complete all modules to become a MedVision Master`}
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
                {totalScore}
              </span>
              <span className="text-slate-500 text-sm ml-1">pts</span>
            </div>
          </div>
          <ProgressBar current={completedCount} total={4} color="bg-gradient-to-r from-cyan-500 to-indigo-500" />
          {badges.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-700/50">
              <p className="text-xs text-slate-500 mb-2">Badges Earned</p>
              <BadgeDisplay badges={badges} />
            </div>
          )}
        </motion.div>
      </div>

      {/* Module Cards */}
      <div className="max-w-4xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {moduleEntries.map(({ key, mod, isCompleted, moduleScore, Icon }, idx) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.1 }}
            >
              <Link to={createPageUrl(`Module?id=${key}`)}>
                <div className={`group relative bg-slate-900 border rounded-2xl p-6 transition-all duration-300 hover:bg-slate-800 ${
                  isCompleted ? "border-emerald-700" : "border-slate-800"
                }`}>
                  <div className={`absolute top-0 left-0 w-1 h-full rounded-l-2xl bg-gradient-to-b ${mod.color}`} />
                  <div className="flex items-start justify-between">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 transition-colors group-hover:translate-x-1 transform duration-200" />
                  </div>
                  <h3 className="text-base font-semibold mt-4 text-slate-100 group-hover:text-white transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {mod.subtitle}
                  </p>
                  {isCompleted && (
                    <div className="flex items-center gap-2 mt-3 text-xs text-emerald-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Completed • {moduleScore} pts
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-4xl mx-auto px-6 pb-10 text-center">
        <p className="text-xs text-slate-600">
          Introduction to ML in Medical Imaging — Interactive Learning Module
        </p>
      </div>
    </div>
  );
}