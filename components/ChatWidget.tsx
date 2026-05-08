"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send, MessageSquare, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const OPENING_MESSAGE: Message = {
  role: "assistant",
  content:
    "Hi, I am Fred's property assistant. Looking to buy, rent or invest in Lagos? Ask me anything.",
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([OPENING_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: "user", content: text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.filter((m) => m.role !== "assistant" || m !== OPENING_MESSAGE),
        }),
      });

      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.content }]);
    } catch {
      setError("Something went wrong. Please try again or WhatsApp us directly.");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      {/* Chat panel */}
      <div
        className="fixed bottom-24 right-5 z-50 w-[340px] max-w-[calc(100vw-2.5rem)] overflow-hidden transition-all duration-300"
        style={{
          backgroundColor: "#141414",
          border: "1px solid #2A2A2A",
          boxShadow: "0 24px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(201,168,76,0.08)",
          borderRadius: "2px",
          opacity: open ? 1 : 0,
          transform: open ? "translateY(0) scale(1)" : "translateY(12px) scale(0.97)",
          pointerEvents: open ? "all" : "none",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{ backgroundColor: "#0E0E0E", borderBottom: "1px solid #2A2A2A" }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 flex items-center justify-center shrink-0"
              style={{ backgroundColor: "#C9A84C" }}
            >
              <span
                className="text-[0.55rem] font-semibold tracking-widest"
                style={{ color: "#1A1A1A", fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                FR
              </span>
            </div>
            <div>
              <p
                className="text-xs font-medium leading-none"
                style={{ color: "#EDEDEA", fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                Fred Realtors
              </p>
              <p
                className="text-[0.6rem] mt-0.5"
                style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif", letterSpacing: "0.08em" }}
              >
                Property Assistant
              </p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-1 transition-colors duration-200"
            style={{ color: "rgba(237,237,234,0.4)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(237,237,234,0.4)")}
            aria-label="Close chat"
          >
            <X size={16} />
          </button>
        </div>

        {/* Messages */}
        <div
          className="overflow-y-auto p-4 space-y-3"
          style={{ height: "320px" }}
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className="max-w-[85%] px-3 py-2.5 text-xs leading-relaxed"
                style={{
                  backgroundColor:
                    msg.role === "user"
                      ? "#C9A84C"
                      : "#1E1E1E",
                  color:
                    msg.role === "user"
                      ? "#1A1A1A"
                      : "rgba(237,237,234,0.85)",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  borderRadius: "1px",
                  border: msg.role === "assistant" ? "1px solid #2A2A2A" : "none",
                }}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {/* Loading indicator */}
          {loading && (
            <div className="flex justify-start">
              <div
                className="px-3 py-2.5 flex items-center gap-2"
                style={{
                  backgroundColor: "#1E1E1E",
                  border: "1px solid #2A2A2A",
                  borderRadius: "1px",
                }}
              >
                <Loader2 size={12} className="animate-spin" style={{ color: "#C9A84C" }} />
                <span
                  className="text-xs"
                  style={{ color: "rgba(237,237,234,0.5)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                >
                  Typing...
                </span>
              </div>
            </div>
          )}

          {/* Error state */}
          {error && (
            <div
              className="px-3 py-2.5 text-xs"
              style={{
                backgroundColor: "rgba(201,168,76,0.06)",
                border: "1px solid rgba(201,168,76,0.2)",
                color: "rgba(237,237,234,0.6)",
                fontFamily: "var(--font-dm-sans), sans-serif",
              }}
            >
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div
          className="px-3 py-3 flex gap-2 items-center"
          style={{ borderTop: "1px solid #2A2A2A", backgroundColor: "#0E0E0E" }}
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Type a message..."
            disabled={loading}
            className="flex-1 bg-transparent text-xs outline-none"
            style={{
              color: "#EDEDEA",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          />
          <button
            onClick={send}
            disabled={loading || !input.trim()}
            className="w-8 h-8 flex items-center justify-center shrink-0 transition-all duration-200"
            style={{
              backgroundColor: input.trim() && !loading ? "#C9A84C" : "#2A2A2A",
              color: input.trim() && !loading ? "#1A1A1A" : "rgba(237,237,234,0.2)",
            }}
            aria-label="Send message"
          >
            <Send size={13} />
          </button>
        </div>
      </div>

      {/* FAB trigger button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 flex items-center justify-center transition-all duration-300"
        style={{
          backgroundColor: open ? "#A8873A" : "#C9A84C",
          boxShadow: "0 8px 32px rgba(201,168,76,0.35), 0 2px 8px rgba(0,0,0,0.5)",
          transform: open ? "scale(0.92)" : "scale(1)",
          borderRadius: "2px",
        }}
        onMouseEnter={(e) => {
          if (!open) e.currentTarget.style.backgroundColor = "#D4B96A";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = open ? "#A8873A" : "#C9A84C";
        }}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <X size={22} style={{ color: "#1A1A1A" }} />
        ) : (
          <MessageSquare size={22} style={{ color: "#1A1A1A" }} />
        )}
      </button>
    </>
  );
}
