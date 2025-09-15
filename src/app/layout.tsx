import "./../styles/globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "InterviewPro AI (Demo)",
  description: "Voice-based mock interviews with instant feedback",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
