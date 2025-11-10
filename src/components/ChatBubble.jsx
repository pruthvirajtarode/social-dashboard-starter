import React from "react";

export default function ChatBubble({ me = false, name, time, text }) {
  return (
    <div className={`flex ${me ? "justify-end" : "justify-start"} mb-3`}>
      <div className={`max-w-[78%] rounded-2xl px-4 py-2 shadow
        ${me ? "bg-blue-600 text-white rounded-br-sm" : "bg-white dark:bg-gray-800 rounded-bl-sm"}
      `}>
        {!me && (
          <div className="text-xs font-semibold text-gray-500 dark:text-gray-300 mb-1">
            {name}
          </div>
        )}
        <div className="whitespace-pre-wrap leading-relaxed">{text}</div>
        <div className={`mt-1 text-[10px] ${me ? "text-blue-100" : "text-gray-400"}`}>{time}</div>
      </div>
    </div>
  );
}
