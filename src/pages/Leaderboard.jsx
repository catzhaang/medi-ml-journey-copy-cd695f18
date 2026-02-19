import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { ArrowLeft, Trophy, Medal, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import BadgeDisplay from "../components/game/BadgeDisplay";

export default function Leaderboard() {
  const [players, setPlayers] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const u = await base44.auth.me();
      setUser(u);
      const all = await base44.entities.PlayerProgress.list("-total_score", 50);
      setPlayers(all);
      setLoading(false);
    };
    load();
  }, []);

  const getRankDecor = (index) => {
    if (index === 0) return { icon: Crown, bg: "bg-gradient-to-r from-amber-500 to-yellow-500", text: "text-amber-400" };
    if (index === 1) return { icon: Medal, bg: "bg-gradient-to-r from-slate-400 to-slate-500", text: "text-slate-300" };
    if (index === 2) return { icon: Medal, bg: "bg-gradient-to-r from-orange-400 to-orange-600", text: "text-orange-400" };
    return { icon: null, bg: "bg-slate-700", text: "text-slate-400" };
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="max-w-2xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to={createPageUrl("Home")}>
            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-3">
              <Trophy className="w-6 h-6 text-amber-400" />
              Leaderboard
            </h1>
            <p className="text-sm text-slate-500">Top learners ranked by score</p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-slate-800/50 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : players.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <Trophy className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No scores yet. Be the first to play!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {players.map((player, idx) => {
              const decor = getRankDecor(idx);
              const Icon = decor.icon;
              const isCurrentUser = player.player_email === user?.email;
              
              return (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${
                    isCurrentUser
                      ? "bg-indigo-500/10 border-indigo-500/30"
                      : "bg-slate-800/40 border-slate-700/40 hover:bg-slate-800/60"
                  }`}
                >
                  {/* Rank */}
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${decor.bg}`}>
                    {Icon ? (
                      <Icon className="w-4 h-4 text-white" />
                    ) : (
                      <span className="text-sm font-bold text-white">{idx + 1}</span>
                    )}
                  </div>

                  {/* Name */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-100 truncate">
                      {player.player_name}
                      {isCurrentUser && <span className="text-xs text-indigo-400 ml-2">(You)</span>}
                    </p>
                    <p className="text-xs text-slate-500">
                      {player.modules_completed?.length || 0}/4 modules
                    </p>
                  </div>

                  {/* Badges */}
                  <BadgeDisplay badges={player.badges} compact />

                  {/* Score */}
                  <div className="text-right flex-shrink-0">
                    <p className={`text-lg font-bold ${decor.text}`}>
                      {player.total_score || 0}
                    </p>
                    <p className="text-xs text-slate-600">pts</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}