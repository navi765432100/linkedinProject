"use client";
import { chat } from "@/app/api";
import { useMutation } from "@tanstack/react-query";
import React, { useState, CSSProperties } from "react";

interface Message {
  sender: "user" | "bot";
  text: string;
}

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const { mutate: chatMutate, isPending } = useMutation({
    mutationKey: ["chatfetch"],
    mutationFn: chat,
    onSuccess: (data) => {
      const botReply = data?.data?.reply;

      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    },
    onError: () => {
      alert("Failed to send chat message.");
    },
  });

  const sendMessage = () => {
    if (!input) return;

    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    chatMutate({ message: input });
    setInput("");
  };

  return (
    <div style={styles.chatContainer}>
      <div style={styles.messagesBox}>
        {messages.map((msg, i) => {
          console.log(msg, "msg890");
          return (
            <div
              key={i}
              style={{
                ...styles.message,
                alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                background: msg.sender === "user" ? "#4f46e5" : "#ddd",
                color: msg.sender === "user" ? "#fff" : "#000",
              }}
            >
              {msg.text}
            </div>
          );
        })}
      </div>

      <div style={styles.inputBox}>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setInput("");
              // e.preventDefault();
              sendMessage();
            }
          }}
        />
        <button
          style={styles.button}
          onClick={sendMessage}
          disabled={isPending}
        >
          {isPending ? "loading..." : "Send"}
        </button>
      </div>
    </div>
  );
};

const styles: Record<string, CSSProperties> = {
  chatContainer: {
    width: "400px",
    height: "600px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "10px",
    display: "flex",
    flexDirection: "column",
    margin: "20px auto",
  },
  messagesBox: {
    flex: 1,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  message: {
    padding: "10px 15px",
    borderRadius: "10px",
    maxWidth: "70%",
  },
  inputBox: {
    display: "flex",
  },
  input: {
    flex: 1,
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  button: {
    marginLeft: "10px",
    padding: "10px 15px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Chatbot;
