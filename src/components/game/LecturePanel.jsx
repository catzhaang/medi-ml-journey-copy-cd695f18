import React from "react";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

export default function LecturePanel({ title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
          <BookOpen className="w-4 h-4 text-slate-500" />
        </div>
        <h3 className="text-base font-semibold text-slate-800">{title}</h3>
      </div>
      <div className="px-6 py-5">
        <ReactMarkdown
          className="prose prose-sm prose-slate max-w-none
            [&>p]:leading-relaxed [&>p]:text-slate-600
            [&>ul]:text-slate-600 [&>ul]:space-y-2 [&>ul]:my-3
            [&>li]:leading-relaxed
            [&>h1]:text-lg [&>h2]:text-base [&>h3]:text-sm
            [&_strong]:text-slate-800
            [&_table]:text-sm [&_th]:bg-slate-50 [&_th]:px-3 [&_th]:py-2 [&_td]:px-3 [&_td]:py-2 [&_td]:border-t"
          components={{
            table: ({ children }) => (
              <div className="overflow-x-auto rounded-lg border border-slate-200 my-3">
                <table className="w-full">{children}</table>
              </div>
            ),
          }}
        >
          {text}
        </ReactMarkdown>
      </div>
    </motion.div>
  );
}