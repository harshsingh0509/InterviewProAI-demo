import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-6">
      <header className="card p-8">
        <h1 className="text-3xl font-bold">InterviewPro AI — Demo</h1>
        <p className="mt-2 text-sm text-gray-300">
          Practice voice interviews, get AI‑generated questions and instant feedback.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/interview" className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 transition">Start Interview</Link>
          <Link href="/dashboard" className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 transition">Dashboard</Link>
        </div>
      </header>

      <section className="grid md:grid-cols-3 gap-4">
        <div className="card p-5">
          <h3 className="font-semibold">Voice Agent (Vapi)</h3>
          <p className="text-sm text-gray-300">Connects to a voice interviewer and records a transcript.</p>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold">Question Gen (Gemini)</h3>
          <p className="text-sm text-gray-300">Creates role‑specific questions with adjustable difficulty.</p>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold">Feedback Engine</h3>
          <p className="text-sm text-gray-300">Analyzes clarity, confidence & content; stores results in Firestore.</p>
        </div>
      </section>
    </div>
  );
}
