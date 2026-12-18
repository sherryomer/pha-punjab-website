import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { TenderListings, type Tender } from "./TenderListings";

export const metadata: Metadata = { title: "Tenders" };

const tenders: Tender[] = [
  {
    title: "Pre-qualification of firms, OEMs and authorized dealers for procurement of a truck-mounted articulated aerial work platform (sky lift) for tree pruning",
    type: "Goods",
    publishDate: "2026-12-07",
    closeDate: "2026-12-22",
    notice: "sky-lift-notice.pdf",
    biddingDocument: "sky-lift-prequalification.pdf",
    preBidMinutes: "pre-bid-meeting-minutes.pdf",
  },
  {
    title: "Procurement of machinery (excavator)",
    type: "Goods",
    publishDate: "2026-12-07",
    closeDate: "2026-12-22",
    notice: "excavator-notice.pdf",
    biddingDocument: "excavator-bidding.pdf",
    preBidMinutes: "pre-bid-meeting-minutes.pdf",
  },
  {
    title: "Procurement of machinery (implements – bush cutters, sprayers, engines, pumps, chain saws, leaf vacuums and hedge cutters)",
    type: "Goods",
    publishDate: "2026-12-07",
    closeDate: "2026-12-22",
    notice: "bush-cutters-and-implements-notice.pdf",
    biddingDocument: "bush-cutters-and-implements-bidding.pdf",
    preBidMinutes: "pre-bid-meeting-minutes.pdf",
  },
  {
    title: "Procurement of machinery (implements – lawn mowers, shredders, trimmers, edgers, shears and loppers)",
    type: "Goods",
    publishDate: "2026-12-07",
    closeDate: "2026-12-22",
    notice: "lawn-mowers-and-implements-notice.pdf",
    biddingDocument: "lawn-mowers-and-implements-bidding.pdf",
    preBidMinutes: "pre-bid-meeting-minutes.pdf",
  },
];

export default function Page() {
  return (
    <section className="wrap py-12 sm:py-16" aria-labelledby="tenders-heading">
      <h1 id="tenders-heading" className="text-4xl text-canopy sm:text-5xl">Tenders</h1>
      <Suspense fallback={<p className="mt-8 text-sm text-muted">Loading tenders…</p>}>
        <CurrentTenderListings />
      </Suspense>
    </section>
  );
}

async function CurrentTenderListings() {
  await connection();
  return <TenderListings tenders={tenders} initialTime={new Date().getTime()} />;
}
