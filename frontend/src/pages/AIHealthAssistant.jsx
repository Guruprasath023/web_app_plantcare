import { useState } from "react";
import axios from "axios";

export default function AIHealthAssistant() {
  const [text, setText] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    setLoading(true);
    setResponse("");

    try {
      const res = await axios.post(
        "http://localhost:5000/health/ai-diagnose",
        { description: text },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setResponse(res.data.response);
    } catch {
      setResponse("AI service unavailable. Try again later.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">
        🤖 AI Plant Health Assistant
      </h1>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Describe the plant issue..."
        className="w-full bg-gray-800 p-4 rounded mb-4"
        rows={4}
      />

      <button
        onClick={askAI}
        disabled={loading}
        className="bg-green-600 px-4 py-2 rounded"
      >
        {loading ? "Analyzing..." : "Ask AI"}
      </button>

      {response && (
        <div className="bg-gray-800 p-6 rounded mt-6 whitespace-pre-line">
          {response}
        </div>
      )}
    </div>
  );
}
