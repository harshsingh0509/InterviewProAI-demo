import { getPastSessions } from "@/lib/mock-data";

export default async function DashboardPage() {
  const sessions = await getPastSessions();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Your Dashboard</h1>
      <div className="grid gap-4">
        {sessions.map((s) => (
          <div key={s.id} className="card p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{s.role}</h3>
                <p className="text-xs text-gray-400">{new Date(s.startedAt).toLocaleString()}</p>
              </div>
              <span className="text-xs px-2 py-1 rounded bg-white/10">{s.status}</span>
            </div>
            <div className="mt-3 text-sm text-gray-300">
              <p><b>Score:</b> {s.feedback.score}/10</p>
              <p className="mt-1"><b>Strengths:</b> {s.feedback.strengths.join(", ")}</p>
              <p className="mt-1"><b>Improvements:</b> {s.feedback.improvements.join(", ")}</p>
            </div>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm">Transcript</summary>
              <pre className="mt-2 text-xs whitespace-pre-wrap">{s.transcript}</pre>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}
