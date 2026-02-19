import React from "react";
import { motion } from "framer-motion";
import { BADGES } from "./ModuleData";

export default function BadgeDisplay({ badges = [], compact = false }) {
  if (!badges || badges.length === 0) {
    return compact ? null : (
      <p className="text-xs text-slate-400 italic">No badges earned yet</p>
    );
  }

  return (
    <div className={`flex ${compact ? "gap-1" : "flex-wrap gap-2"}`}>
      {badges.map((badgeId) => {
        const badge = BADGES[badgeId];
        if (!badge) return null;
        return (
          <motion.div
            key={badgeId}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`${
              compact
                ? "w-7 h-7 text-sm"
                : "w-12 h-12 text-xl"
            } rounded-xl bg-gradient-to-br from-amber-50 to-yellow-100 border border-amber-200 flex items-center justify-center`}
            title={badge.name}
          >
            {badge.icon}
          </motion.div>
        );
      })}
    </div>
  );
}