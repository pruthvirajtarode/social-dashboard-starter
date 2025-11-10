import React, { useRef, useState, useEffect } from "react";
import ChatBubble from "../components/ChatBubble";

const seed = [
  { id: 1, me: false, name: "Aarav", time: "09:41", text: "Hey! Can you share the latest social stats?" },
  { id: 2, me: true,  name: "You",   time: "09:42", text: "Sure! I’ll post a dashboard link in a minute." },
  { id: 3, me: false, name: "Aarav", time: "09:43", text: "Perfect. We need growth numbers for the review." },
];

export default function Messages() {
  const [messages, setMessages] = useState(seed);
  const [draft, setDraft] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages(prev => [
      ...prev,
      { id: prev.length + 1, me: true, name: "You", time, text }
    ]);
    setDraft("");
    // Simulate a quick reply
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { id: prev.length + 1, me: false, name: "Aarav", time, text: "Got it ✅" }
      ]);
    }, 800);
  };

  const onKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold">💬 Messages</h1>
        <p className="text-gray-600 dark:text-gray-300">Team conversation and quick updates.</p>
      </div>

      <div className="flex-1 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Chat area */}
        <div className="h-[48vh] overflow-y-auto p-4 md:p-6">
          {messages.map(m => (
            <ChatBubble key={m.id} me={m.me} name={m.name} time={m.time} text={m.text} />
          ))}
          <div ref={endRef} />
        </div>

        {/* Composer */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-3 md:p-4 bg-white dark:bg-gray-900">
          <div className="flex gap-2">
            <textarea
              value={draft}
              onChange={e => setDraft(e.target.value)}
              onKeyDown={onKey}
              rows={1}
              placeholder="Type a message…"
              className="flex-1 resize-none rounded-lg border border-gray-300 dark:border-gray-700 px-4 py-2 outline-none
                         focus:ring-2 focus:ring-blue-400 dark:bg-gray-800"
            />
            <button
              onClick={send}
              className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:opacity-90"
            >
              Send
            </button>
          </div>
          <div className="text-[11px] text-gray-400 mt-1">Press Enter to send • Shift+Enter for new line</div>
        </div>
      </div>
    </div>
  );
}
