"use client";

import { useEffect, useState } from "react";

export type Tender = {
  title: string;
  type?: "Services" | "Goods";
  publishDate?: string;
  closeDate?: string;
  notice: string;
  biddingDocument: string;
  preBidMinutes?: string;
};

const pakistanDay = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Karachi",
  dateStyle: "short",
});

const displayDate = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function formatDate(date?: string) {
  return date ? displayDate.format(new Date(date)) : "";
}

const columns = ["Department", "Procurement Title", "Type", "Publish Date", "Close Date", "Tender Notice", "Bidding Document", "PreBid Meeting Minutes"];

function DocumentLinks({ file, label }: { file: string; label: string }) {
  const href = `/tenders/${file}`;
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-2 font-semibold text-leaf">
      <a href={href} target="_blank" rel="noopener" aria-label={`View ${label} (PDF, opens in a new tab)`} className="underline underline-offset-4">View</a>
      <a href={href} download aria-label={`Download ${label} (PDF)`} className="underline underline-offset-4">Download</a>
    </div>
  );
}

export function TenderListings({ tenders, initialTime }: { tenders: Tender[]; initialTime: number }) {
  const [view, setView] = useState("open");
  const [today, setToday] = useState(() => pakistanDay.format(initialTime));

  useEffect(() => {
    const refreshDate = () => setToday(pakistanDay.format(Date.now()));
    const timer = window.setInterval(refreshDate, 30_000);
    window.addEventListener("focus", refreshDate);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshDate);
    };
  }, []);

  const visibleTenders = tenders.filter(({ closeDate }) => {
    const closed = Boolean(closeDate && closeDate < today);
    return view === "archive" ? closed : !closed;
  });

  return (
    <>
      <div className="mt-8">
        <label htmlFor="tender-view" className="mr-3 text-sm font-semibold text-canopy">Show</label>
        <select id="tender-view" value={view} onChange={(event) => setView(event.target.value)} className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-canopy">
          <option value="open">Open tenders</option>
          <option value="archive">Archive</option>
        </select>
      </div>
      {visibleTenders.length === 0 ? (
        <p className="mt-4 rounded-xl border border-line bg-white p-5 text-sm text-muted" role="status">
          {view === "archive" ? "No archived tenders." : "No open tenders."}
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="Tender listings">
          <table className="w-full min-w-[64rem] border-collapse text-left text-sm">
            <caption className="sr-only">Punjab Horticulture Authority procurement listings</caption>
            <thead className="border-b border-line bg-canopy text-white">
              <tr>
                {columns.map((column) => (
                  <th key={column} scope="col" className="px-4 py-4 font-semibold">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {visibleTenders.map((tender) => (
                <tr key={tender.notice} className="align-top odd:bg-white even:bg-mist">
                  <td className="w-40 px-4 py-4">Punjab Horticulture Authority</td>
                  <th scope="row" className="w-[36%] px-4 py-4 font-semibold text-canopy">{tender.title}</th>
                  <td className="px-4 py-4">{tender.type}</td>
                  <td className="px-4 py-4">{formatDate(tender.publishDate)}</td>
                  <td className="px-4 py-4">{formatDate(tender.closeDate)}</td>
                  <td className="px-4 py-4"><DocumentLinks file={tender.notice} label={`notice for ${tender.title}`} /></td>
                  <td className="px-4 py-4"><DocumentLinks file={tender.biddingDocument} label={`bidding document for ${tender.title}`} /></td>
                  <td className="px-4 py-4">{tender.preBidMinutes && <DocumentLinks file={tender.preBidMinutes} label={`pre-bid meeting minutes for ${tender.title}`} />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
