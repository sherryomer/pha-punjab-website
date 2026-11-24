import type { Metadata } from "next";
import { PhaChat } from "@/components/PhaChat";

export const metadata: Metadata = {
  title: "Ask PHA",
  description: "Ask about district agencies, complaints, Tree NOCs and published PHA projects.",
};

export default function AskPhaPage() {
  return (
    <section className="bg-mist py-10 sm:py-16">
      <div className="wrap">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold text-leaf">Public pilot</p>
          <h1 className="mt-2 text-4xl text-canopy sm:text-5xl">Ask PHA</h1>
          <p className="mt-3 max-w-xl text-muted">
            Ask about your district agency, complaint targets, Tree NOCs or PHA projects.
            Answers link to the published pages they come from.
          </p>
          <PhaChat />
        </div>
      </div>
    </section>
  );
}
