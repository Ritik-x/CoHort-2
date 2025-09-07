import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3000"); // your backend server

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    // Listen for bot replies from backend
    socket.on("reply", (data) => {
      setMessages((prev) => [...prev, { sender: "bot", text: data }]);
    });

    return () => {
      socket.off("reply");
    };
  }, []);

  const sendMessage = () => {
    if (input.trim() === "") return;

    // Add user message to history
    setMessages((prev) => [...prev, { sender: "user", text: input }]);

    // Send to backend
    socket.emit("message", input);

    setInput("");
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-3 rounded-2xl max-w-xs ${
              msg.sender === "user"
                ? "bg-purple-600 ml-auto"
                : "bg-gray-700 mr-auto"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="p-4 flex gap-2 border-t border-gray-700">
        <input
          type="text"
          className="flex-1 p-3 rounded-xl bg-gray-800 border border-gray-600 focus:outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-purple-600 rounded-xl hover:bg-purple-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
