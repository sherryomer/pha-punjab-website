"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { answerPhaQuestion, type PhaAnswer } from "@/lib/pha-assistant";

const examples = [
  "Which agency covers Kasur?",
  "How do I report a broken swing?",
  "How do I get a Tree NOC in Lahore?",
  "What is the status of Nasir Bagh redevelopment?",
];

type Exchange = { question: string; answer: PhaAnswer };

export function PhaChat({ compact = false }: { compact?: boolean }) {
  const [draft, setDraft] = useState("");
  const questionId = useId();
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const log = transcript.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [exchanges]);

  function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed) return;
    setExchanges((current) => [...current, { question: trimmed, answer: answerPhaQuestion(trimmed) }]);
    setDraft("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(draft);
  }

  return (
    <div className={`flex min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm ${compact ? "flex-1" : "mt-7"}`}>
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-line bg-canopy px-5 py-4 text-white sm:px-6">
        <h2 className="font-display text-xl font-semibold">PHA assistant</h2>
        <div className="flex items-center gap-1">
          {exchanges.length > 0 && (
          <button type="button" onClick={() => { setExchanges([]); setDraft(""); }} className="rounded px-2 py-1 text-sm underline underline-offset-4 hover:bg-white/10">
            Clear chat
          </button>
          )}
          {compact && (
            <button type="button" popoverTarget="ask-pha-popup" popoverTargetAction="hide" aria-label="Close Ask PHA" className="rounded px-2 py-1 text-2xl leading-none hover:bg-white/10">
              ×
            </button>
          )}
        </div>
      </div>
      <div ref={transcript} role="log" aria-label="Conversation" className="min-h-0 max-h-[28rem] flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
        {exchanges.length === 0 && (
          <div>
            <p className="font-semibold text-canopy">Try a question</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {examples.map((question) => (
                <button key={question} type="button" onClick={() => ask(question)} className="rounded-lg border border-line px-3 py-2.5 text-left text-sm text-canopy hover:bg-mist focus-visible:outline-2 focus-visible:outline-canopy">
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}
        {exchanges.map(({ question, answer }, index) => (
          <div key={index} className="space-y-3">
            <p className="ml-auto w-fit max-w-[92%] break-words rounded-2xl rounded-br-sm bg-canopy px-4 py-3 text-white">
              <span className="sr-only">You asked. </span>{question}
            </p>
            <div className="max-w-[95%] space-y-2 rounded-2xl rounded-bl-sm bg-mist px-4 py-3 text-ink">
              <span className="sr-only">PHA assistant. </span>
              {answer.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <ul aria-label="Sources" className="flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-2 text-sm">
                {answer.sources.map(({ label, href }) => (
                  <li key={href}><Link href={href} className="font-semibold text-canopy underline underline-offset-4">{label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="shrink-0 border-t border-line p-4 sm:p-5">
        <label htmlFor={questionId} className="text-sm font-semibold text-canopy">Your question</label>
        <div className="mt-2 flex gap-2">
          <input id={questionId} value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={300}
            placeholder="Ask about a PHA service or project" autoComplete="off"
            className="min-w-0 flex-1 rounded-lg border border-line px-3 py-2.5 text-base text-ink focus-visible:outline-2 focus-visible:outline-canopy" />
          <button disabled={!draft.trim()} type="submit" className="rounded-lg bg-canopy px-4 py-2.5 font-semibold text-white hover:bg-canopy-deep disabled:opacity-50">
            Ask
          </button>
        </div>
      </form>
    </div>
  );
}
