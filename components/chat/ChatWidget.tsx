"use client";

import { useChat } from "@/hooks/useChat";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import PhotoUpload from "./PhotoUpload";
import { COMPANY } from "@/lib/constants";

export default function ChatWidget() {
  const { messages, isOpen, isTyping, leadCreated, leadId, sessionId, setOpen, sendMessage } = useChat();

  return (
    <>
      {/* Chat panel */}
      {isOpen && (
        <div
          className="fixed bottom-20 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col z-50"
          style={{ height: "min(600px, calc(100vh - 8rem))" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#1e293b] rounded-t-2xl shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#ea580c] flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Summit AI</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span className="text-white/60 text-xs">Online · {COMPANY.phone}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-white/60 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <ChatMessages messages={messages} isTyping={isTyping} />

          {/* Photo upload (only after lead created) */}
          {leadCreated && leadId && (
            <PhotoUpload leadId={leadId} sessionId={sessionId} />
          )}

          {/* Input */}
          <ChatInput onSend={sendMessage} disabled={isTyping} />
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setOpen(!isOpen)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-14 h-14 rounded-2xl bg-[#ea580c] text-white shadow-lg shadow-orange-900/30 hover:bg-[#c2410c] transition-all hover:scale-105 active:scale-95 z-50 flex items-center justify-center"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>

      {/* Notification dot when closed */}
      {!isOpen && messages.length === 1 && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-14 h-14 rounded-2xl z-50 pointer-events-none">
          <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-white" />
        </div>
      )}
    </>
  );
}
