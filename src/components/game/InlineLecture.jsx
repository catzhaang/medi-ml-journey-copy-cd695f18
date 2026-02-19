import React from "react";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";
import QuestionCard from "./QuestionCard";

export default function InlineLecture({ title, sections, onAnswer, questionResults }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-slate-900 rounded-2xl border border-slate-800 shadow-sm overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-slate-800">
        <h3 className="text-lg font-bold text-slate-100">{title}</h3>
      </div>
      <div className="divide-y divide-slate-800">
        {sections.map((section, idx) => (
          <div key={idx} className="px-6 py-5">
            {section.type === "text" && (
              <>
                {section.subtitle && (
                  <h4 className="text-base font-semibold text-emerald-500 mb-3">{section.subtitle}</h4>
                )}
                {section.image && (
                  <div className="mb-4 rounded-xl overflow-hidden border border-slate-700 max-w-3xl">
                    <img 
                      src={section.image} 
                      alt={section.subtitle || "Medical imaging example"} 
                      className="w-full h-auto"
                    />
                  </div>
                )}
                <ReactMarkdown
                  className="prose prose-sm prose-invert max-w-none
                    [&>p]:leading-relaxed [&>p]:text-slate-300
                    [&>ul]:text-slate-300 [&>ul]:space-y-2 [&>ul]:my-3 [&>ul]:list-none [&>ul]:pl-0
                    [&>li]:leading-relaxed [&>li]:pl-0
                    [&>h1]:text-lg [&>h2]:text-base [&>h3]:text-sm
                    [&_strong]:text-emerald-400 [&_strong]:font-semibold"
                  components={{
                    ul: ({ children }) => <div className="space-y-2 my-3">{children}</div>,
                    li: ({ children }) => <div className="text-slate-300">{children}</div>
                  }}
                >
                  {section.content}
                </ReactMarkdown>
              </>
            )}
            {section.type === "question" && (
              <div className="max-w-3xl">
                <QuestionCard
                  question={section}
                  onAnswer={onAnswer}
                  alreadyAnswered={!!questionResults[section.id]}
                  compact={true}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}