import React from "react";

export default function SupportBanner({ support, onChat, onKnowledgeBase }) {
  if (!support) return null;

  return (
    <div className="bg-gray-500/60 shadow-lg  rounded-2xl p-10 relative overflow-hidden text-on-primary">
      <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-md">
        <div>
          <h3 className="font-headline-sm text-headline-sm mb-2">
            {support.title}
          </h3>
          <p className="text-on-primary-container max-w-xl">
            {support.description}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
          <button
            onClick={onChat}
            className="bg-gray-500/90 text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2"
          >
            <span className="material-symbols-outlined">chat</span> Chat with Experts
          </button>
          <button
            onClick={onKnowledgeBase}
            className="bg-white/10 text-white px-8 py-3 rounded-xl font-bold hover:bg-white/20 transition-colors"
          >
            Browse Knowledge Base
          </button>
        </div>
      </div>
    </div>
  );
}