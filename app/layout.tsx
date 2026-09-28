import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kanupriya Pal | Senior Frontend Engineer (React, Next.js, TypeScript, AI Integration)",
  description:
    "Senior Frontend Engineer with 5+ years building scalable React.js & Next.js applications, now specializing in AI-powered UIs — LLM integration, streaming chat and RAG search. Expert in microfrontends, performance optimization & design systems.",
  keywords: [
    "Frontend Engineer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Microfrontend",
    "Remote",
    "Kanupriya Pal",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Microfrontend Architecture",
    "Frontend Developer India",
    "Senior React Developer",
    "AI Frontend Engineer",
    "LLM Integration",
    "RAG",
    "Vercel AI SDK",
    "Streaming Chat UI",
  ],
  authors: [{ name: "Kanupriya Pal" }],
  openGraph: {
    title: "Kanupriya Pal — Senior Frontend Engineer",
    description:
      "5+ years building scalable React.js & Next.js apps and AI-powered UIs (LLM APIs, streaming, RAG). Open to remote opportunities with EST overlap.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}
