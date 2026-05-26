"use client";

import { useState } from "react";

export default function Messages() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  const sendMessage = () => {
    if (!message) return;
    setMessages([...messages, message]);
    setMessage("");
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">Student Messages</h2>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border p-2 w-full mt-2"
        placeholder="Write a message..."
      />

      <button onClick={sendMessage} className="bg-green-600 text-white mt-2 p-2">
        Send
      </button>

      <div className="mt-4">
        {messages.map((m, i) => (
          <p key={i} className="bg-gray-200 p-2 mt-1 rounded">
            {m}
          </p>
        ))}
      </div>
    </div>
  );
}