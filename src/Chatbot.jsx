import { useState, useRef, useEffect } from "react";
import { FaRobot, FaTimes, FaPaperPlane } from "react-icons/fa";
import "./Chatbot.css";

const KNOWLEDGE = [
  {
    keywords: ["hello", "hi", "hey"],
    answer:
      "Hello! I'm Sai's AI portfolio assistant. Ask me about his projects, technical skills, GitHub, or how to contact him.",
  },
  {
    keywords: ["project", "portfolio", "built"],
    answer:
      "Sai's featured projects include KnowledgeMind AI (enterprise RAG), AgentResearch AI (multi-agent research), and VoiceDesk AI (voice assistant). Explore the Projects section for more details.",
  },
  {
    keywords: ["skill", "technology", "tech stack", "framework"],
    answer:
      "Sai works with Python, SQL, LangChain, LangGraph, CrewAI, RAG, Graph RAG, Azure OpenAI, FAISS, Qdrant, FastAPI, Streamlit, Docker, n8n, and MCP.",
  },
  {
    keywords: ["rag", "retrieval"],
    answer:
      "RAG stands for Retrieval-Augmented Generation. It retrieves relevant information from documents and uses that context to produce more grounded AI answers. Sai explores RAG through KnowledgeMind AI.",
  },
  {
    keywords: ["agent", "agentic", "multi-agent"],
    answer:
      "Sai explores agentic AI systems using tools such as LangGraph and CrewAI, including research workflows and autonomous task orchestration.",
  },
  {
    keywords: ["github", "code", "repository"],
    answer:
      "You can explore Sai's public GitHub repositories here: https://github.com/saireddy1916",
  },
  {
    keywords: ["email", "contact", "hire", "reach"],
    answer:
      "You can contact Sai at saireddythippireddy74@gmail.com or call +91 6302723957.",
  },
  {
    keywords: ["phone", "number", "call"],
    answer: "Sai's contact number is +91 6302723957.",
  },
  {
    keywords: ["resume", "cv"],
    answer:
      "You can view or download Sai's resume using the Resume button on this website.",
  },
];

function getAnswer(question) {
  const input = question.toLowerCase().trim();

  const match = KNOWLEDGE.find((item) =>
    item.keywords.some((keyword) => input.includes(keyword))
  );

  return (
    match?.answer ||
    "I can help you learn about Sai's AI projects, technical skills, GitHub repositories, and contact information. Try asking: 'What projects has Sai built?'"
  );
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm Ask Sai AI. 👋 What would you like to know about Sai's projects or skills?",
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  async function sendMessage(event) {
  event.preventDefault();

  const question = input.trim();

  if (!question) return;

  setInput("");

  setMessages((previous) => [
    ...previous,
    { role: "user", content: question },
    { role: "assistant", content: "Searching Sai's knowledge base..." },
  ]);

  try {
    const response = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: question,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    setMessages((previous) => [
      ...previous.slice(0, -1),
      {
        role: "assistant",
        content: data.answer,
      },
    ]);
  } catch (error) {
    console.error("Chatbot error:", error);

    setMessages((previous) => [
      ...previous.slice(0, -1),
      {
        role: "assistant",
        content:
          "Sorry, I couldn't connect to the AI backend. Please check that the FastAPI server is running on port 8000.",
      },
    ]);
  }
}

  return (
    <>
      <button
        className="chat-launcher"
        onClick={() => setOpen((previous) => !previous)}
        aria-label={open ? "Close chatbot" : "Open chatbot"}
      >
        {open ? <FaTimes /> : <FaRobot />}
      </button>

      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-avatar">
              <FaRobot />
            </div>

            <div>
              <h3>Ask Sai AI</h3>
              <p>Portfolio Assistant • Online</p>
            </div>

            <button
              className="chat-close"
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
            >
              <FaTimes />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message ${
                  message.role === "user" ? "user-message" : "bot-message"
                }`}
              >
                {message.content}
              </div>
            ))}

            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input-area" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Ask about Sai's projects..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={500}
              aria-label="Your message"
            />

            <button type="submit" aria-label="Send message">
              <FaPaperPlane />
            </button>
          </form>
        </div>
      )}
    </>
  );
}