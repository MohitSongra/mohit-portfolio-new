"use client";

import { useState } from "react";

export default function AgentWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`joey-agent ${isOpen ? "open" : ""}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="joey-pill outline-none"
        aria-label="Toggle Agent Chat"
        aria-expanded={isOpen}
      >
        <div className="joey-avatar">MS</div>
        <div className="flex flex-col items-start leading-tight">
          <span className="joey-pill-label">Mohit Agent</span>
          <span className="joey-pill-sub flex items-center gap-1">
            Ask me anything
            <svg
              className="w-3 h-3 text-emerald-500 pill-arrow"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </span>
        </div>
      </button>

      {/* The Chat Panel */}
      <div className="joey-panel">
        <div className="ask-titlebar">
          <div className="ask-dot" />
          <span className="ask-title">Mohit Intelligence</span>
          <span className="ask-status">Online</span>
        </div>
        
        <div className="ask-stream">
          <div className="ask-msg bg-surface/50 text-text border border-stroke shadow-sm self-start">
            Hello! I'm Mohit's AI clone. You can ask me questions about his experience, tech stack, or projects. (Static Demo)
          </div>
        </div>

        <div className="p-4 border-t border-stroke/50 bg-surface/30 backdrop-blur-md">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Type your message..." 
              className="w-full bg-surface/50 border border-stroke rounded-full py-2.5 pl-4 pr-10 text-sm text-text placeholder:text-muted focus:outline-none focus:border-accent/50 transition-colors"
              disabled
            />
            <button 
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-accent text-bg hover:scale-105 transition-transform"
              disabled
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
