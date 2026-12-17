import React, { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X, Sparkles, Minus } from "lucide-react";
import apiServerClient from "@/lib/apiServerClient";

const SUGGESTIONS = [
  "What does CPUTEK do?",
  "Tell me about your LMS",
  "What services do you offer?",
];

const INITIAL_MESSAGE = {
  role: "assistant",
  content: "Hi! I'm the CPUTEK website assistant. Ask me about our products, services, or company.",
};

const FloatingAssistant = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const sendMessage = async (value = input) => {
    const text = value.trim();
    if (!text || loading) return;

    const previous = messages.slice(1).map(({ role, content }) => ({ role, content }));
    setMessages((current) => [...current, { role: "user", content: text }]);
    setInput("");
    setLoading(true);

    try {
      const response = await apiServerClient.fetch("/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: previous }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "The assistant couldn't respond. Please try again.");
      }
      setMessages((current) => [...current, { role: "assistant", content: data.answer }]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: error.message || "I'm unable to connect right now. Please try again shortly.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100] font-sans">
      {open && (
        <section
          className="mb-3 flex h-[min( min(680px, calc(100dvh-110px)), 620px)] w-[min( min(390px, calc(100vw-32px)), 390px)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111111] shadow-[0_18px_70px_rgba(0,0,0,0.55)]"
          aria-label="CPUTEK AI assistant"
        >
          <header className="flex items-center justify-between border-b border-white/10 bg-[#191919] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400 text-black">
                <Bot size={22} />
              </div>
              <div>
                <p className="font-semibold text-white">CPUTEK Assistant</p>
                <p className="flex items-center gap-1.5 text-xs text-white/55">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Here to help
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-lg p-2 text-white/65 transition hover:bg-white/10 hover:text-white"
            >
              <X size={19} />
            </button>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "rounded-br-md bg-yellow-400 text-black"
                      : "rounded-bl-md border border-white/10 bg-[#202020] text-white/90"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="space-y-2 pt-1">
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">Try asking</p>
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="block w-full rounded-xl border border-white/10 px-3 py-2.5 text-left text-sm text-white/80 transition hover:border-yellow-400/50 hover:bg-yellow-400/5"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
            {loading && (
              <div className="flex items-center gap-2 text-sm text-white/55">
                <Sparkles size={15} className="text-yellow-400" />
                CPUTEK is typing...
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="border-t border-white/10 bg-[#151515] p-3"
          >
            <div className="flex items-end gap-2 rounded-xl border border-white/15 bg-[#242424] p-2 focus-within:border-yellow-400/70">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                rows={1}
                maxLength={2000}
                placeholder="Ask about CPUTEK..."
                aria-label="Your message"
                className="max-h-24 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-white/35"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-yellow-400 text-black transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={17} />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-white/35">AI responses may need confirmation. Contact CPUTEK for official details.</p>
          </form>
        </section>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? "Close CPUTEK assistant" : "Open CPUTEK assistant"}
          className="group flex h-14 items-center gap-2 rounded-full border border-yellow-300/40 bg-yellow-400 px-5 text-black shadow-[0_8px_30px_rgba(250,204,21,0.25)] transition hover:-translate-y-0.5 hover:bg-yellow-300"
        >
          {open ? <Minus size={21} /> : <MessageCircle size={22} />}
          <span className="text-sm font-bold">{open ? "Minimize" : "Ask CPUTEK"}</span>
        </button>
      </div>
    </div>
  );
};

export default FloatingAssistant;
