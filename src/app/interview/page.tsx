"use client";

import { useState } from "react";

export default function InterviewPage() {
  const [role, setRole] = useState("Software Engineer");
  const [starting, setStarting] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [log, setLog] = useState<string[]>([]);

  async function startInterview() {
    setStarting(true);
    setLog((l) => [...l, "Requesting questions from Gemini..."]);
    const qRes = await fetch("/api/gemini/generate-questions", {
      method: "POST",
      body: JSON.stringify({ role }),
    });
    if (!qRes.ok) {
      setLog((l) => [...l, "Failed to generate questions. Check GEMINI_API_KEY."]);
      setStarting(false);
      return;
    }
    const { questions } = await qRes.json();
    setLog((l) => [...l, `Got ${questions.length} questions.`]);
    setLog((l) => [...l, "Starting Vapi voice session..."]);

    const vRes = await fetch("/api/vapi/start-session", {
      method: "POST",
      body: JSON.stringify({ role, questions }),
    });
    if (!vRes.ok) {
      setLog((l) => [...l, "Failed to start Vapi session. Check VAPI_API_KEY."]);
      setStarting(false);
      return;
    }
    const { sessionId } = await vRes.json();
    setSessionId(sessionId);
    setLog((l) => [...l, `Session started: ${sessionId}`]);
    setStarting(false);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Start a Mock Interview</h1>
      <div className="card p-6 space-y-4">
        <label className="block">
          <span className="text-sm">Target role / prompt</span>
          <input
            className="mt-2 w-full bg-white/5 border border-white/10 rounded p-2 outline-none"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g., Backend Engineer (Java, Spring)"
          />
        </label>
        <button
          onClick={startInterview}
          disabled={starting}
          className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 transition disabled:opacity-50"
        >
          {starting ? "Starting..." : "Start Interview"}
        </button>
        {sessionId && (
          <div className="text-sm text-gray-300">
            Voice session active. Keep this tab open. (In a real app, audio components would connect to Vapi.)
          </div>
        )}
      </div>

      <div className="card p-4">
        <h3 className="font-semibold">Activity</h3>
        <pre className="mt-2 text-xs whitespace-pre-wrap">{log.join("\n")}</pre>
      </div>
    </div>
  );
}
