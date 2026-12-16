import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../../store.js";
import { getBotReply, SUGGESTIONS } from "../../lib/chatbot.js";
import BotAvatar from "../ui/BotAvatar.jsx";
import { CloseIcon, SendIcon } from "../ui/icons.jsx";

const GREETING = { from: "bot", text: "Hi! Ask about any story, or pick a suggestion below.", links: [] };

function Message({ message }) {
  const isUser = message.from === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={isUser ? "max-w-[85%]" : "max-w-[92%]"}>
        <div
          className={`whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
            isUser ? "rounded-br-md bg-ink text-white" : "rounded-bl-md bg-slate-100 text-ink"
          }`}
        >
          {message.text}
        </div>
        {message.links?.length > 0 && (
          <ul className="mt-2 space-y-1.5">
            {message.links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="block rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium leading-snug text-ink transition hover:border-accent hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Chatbot() {
  const { published } = useStore();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([GREETING]);
  const [typing, setTyping] = useState(false);

  // Keep the newest message in view.
  useEffect(() => {
    const list = document.getElementById("chat-list");
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, typing]);

  // Focus the input when the panel opens; Escape closes it.
  useEffect(() => {
    if (!open) return;
    document.getElementById("chat-input")?.focus();
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function send(text) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    setMessages((prev) => [...prev, { from: "user", text: trimmed }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply = getBotReply(trimmed, published);
      setMessages((prev) => [...prev, { from: "bot", ...reply }]);
      setTyping(false);
    }, 450);
  }

  return (
    <>
      {open && (
        <section
          aria-label="Agent"
          className="fixed inset-x-3 bottom-20 z-50 flex h-[min(72dvh,640px)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 sm:inset-x-auto sm:bottom-24 sm:right-6 sm:h-[min(620px,75vh)] sm:w-[400px]"
        >
          <header className="flex shrink-0 items-center justify-between bg-ink px-4 py-3.5 text-white sm:px-5 sm:py-4">
            <div className="flex items-center gap-3">
              <BotAvatar className="h-10 w-10 shrink-0" />
              <div>
                <p className="text-sm font-semibold">Agent</p>
                <p className="text-xs text-slate-300">Ask about any story</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setMessages([GREETING]);
                  setTyping(false);
                }}
                className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="grid h-9 w-9 place-items-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>
          </header>

          <div id="chat-list" className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
            {messages.map((m, i) => (
              <Message key={i} message={m} />
            ))}
            {typing && (
              <div className="flex gap-1 px-1 py-2" role="status" aria-label="Assistant is typing">
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:300ms]" />
              </div>
            )}
          </div>

          <div className="flex shrink-0 gap-2 overflow-x-auto border-t border-slate-100 px-4 pb-1 pt-3 [scrollbar-width:none]">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                disabled={typing}
                className="shrink-0 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-ink-soft transition hover:border-ink hover:text-ink disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex shrink-0 items-center gap-2 p-3 sm:p-4"
          >
            <label htmlFor="chat-input" className="sr-only">
              Your message
            </label>
            <input
              id="chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              maxLength={300}
              autoComplete="off"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3.5 py-2.5 text-base outline-none focus:border-ink focus:ring-2 focus:ring-slate-200 sm:text-sm"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-accent text-white transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <SendIcon />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close Agent" : "Open Agent"}
        className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-full bg-white p-1.5 pr-4 text-sm font-semibold text-ink shadow-xl ring-1 ring-slate-200 transition hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:bottom-6 sm:right-6 sm:pr-5"
      >
        <span className="relative">
          <BotAvatar className="h-12 w-12" />
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white" aria-hidden="true" />
        </span>
        <span>{open ? "Agent" : "Ask Agent"}</span>
        {open && (
          <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-100 text-ink">
            <CloseIcon />
          </span>
        )}
      </button>
    </>
  );
}
