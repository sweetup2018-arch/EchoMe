import React, { useState, useRef, useEffect } from "react";
import "./Chat.css";

function Chat({ mentalState = "Stressed" }) {
  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      text: "I'm here to support you. How are you feeling right now?",
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async () => {
    const trimmed = inputText.trim();
    if (!trimmed || isLoading) return;

    const userMessage = { sender: "user", text: trimmed };
    const updatedMessages = [...messages, userMessage];

    
    setMessages(updatedMessages);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          mental_state: mentalState,
          history: updatedMessages,
        }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        { sender: "assistant", text: data.reply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: "Sorry, I'm having trouble connecting right now. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <>
      <h2 className="chat-title">Let's talk!</h2>

      <div className="chat-container">
        <div className="messages-list">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={
                msg.sender === "assistant" ? "bot-message" : "user-message"
              }
            >
              {msg.text}
            </div>
          ))}

          {isLoading && (
            <div className="bot-message">
              Typing...
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <input
            type="text"
            placeholder="Type your message..."
            className="chat-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
          />
          <button
            className="send-btn"
            onClick={handleSend}
            disabled={isLoading}
          >
            Send
          </button>
        </div>
      </div>

      <p className="chat-disclaimer">
        This chatbot provides general guidance only.
      </p>
    </>
  );
}

export default Chat;