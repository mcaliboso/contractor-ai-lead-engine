"use client";

import { useEffect, useRef } from "react";
import type { ChatMessage } from "@/lib/types/database";

interface ChatMessagesProps {
  messages: ChatMessage[];
  isTyping: boolean;
}

export default function ChatMessages({ messages, isTyping }: ChatMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto chat-scroll p-4 space-y-3">
      {messages.map((msg, i) => (
        <div
          key={i}
          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
        >
          {msg.role === "assistant" && (
            <div className="w-7 h-7 rounded-full bg-[#1e293b] flex items-center justify-center shrink-0 mr-2 mt-0.5">
              <span className="text-white text-xs font-bold">S</span>
            </div>
          )}
          <div
            className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
              msg.role === "user"
                ? "bg-[#ea580c] text-white rounded-tr-sm"
                : "bg-slate-100 text-[#1e293b] rounded-tl-sm"
            }`}
          >
            {msg.content || (
              <span className="text-slate-400 italic text-xs">...</span>
            )}
          </div>
        </div>
      ))}

      {isTyping && (
        <div className="flex justify-start">
          <div className="w-7 h-7 rounded-full bg-[#1e293b] flex items-center justify-center shrink-0 mr-2 mt-0.5">
            <span className="text-white text-xs font-bold">S</span>
          </div>
          <div className="bg-slate-100 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1">
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-slate-400 block" />
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-slate-400 block" />
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-slate-400 block" />
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
