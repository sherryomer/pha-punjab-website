import { PhaChat } from "./PhaChat";

export function PhaChatLauncher() {
  return (
    <>
      <button
        type="button"
        popoverTarget="ask-pha-popup"
        className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-12 items-center gap-3 rounded-full border border-white/30 bg-canopy px-5 py-3 font-semibold text-white shadow-lg hover:bg-canopy-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-canopy sm:right-6"
      >
        <span aria-hidden className="relative mb-0.5 h-4 w-5 rounded-md border-2 border-current after:absolute after:-bottom-1 after:left-0.5 after:h-1.5 after:w-1.5 after:-rotate-45 after:border-b-2 after:border-l-2 after:border-current after:bg-canopy" />
        Ask PHA
      </button>
      <aside
        id="ask-pha-popup"
        popover="auto"
        aria-label="Ask PHA chat"
        className="fixed inset-auto right-4 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+3.75rem)] m-0 w-[min(26rem,calc(100vw-2rem))] max-w-none overflow-visible rounded-2xl bg-transparent p-0 shadow-2xl sm:right-6"
      >
        <div className="flex max-h-[calc(100dvh-max(1rem,env(safe-area-inset-bottom))-4.75rem)] flex-col">
          <PhaChat compact />
        </div>
      </aside>
    </>
  );
}
