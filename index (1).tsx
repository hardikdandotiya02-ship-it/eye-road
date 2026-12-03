import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, ScanSearch, Send, MapPinned, ClipboardCheck, ArrowRight } from "lucide-react";
import { Card, DemoTag } from "@/components/ui-bits";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RoadEye — Report potholes and track road repairs" },
      { name: "description", content: "RoadEye helps citizens report potholes with a photo and location, and track each repair from submission to fix." },
      { property: "og:title", content: "RoadEye — See it. Report it. Track the fix." },
      { property: "og:description", content: "Pothole reporting and road-maintenance tracking for Indian cities." },
    ],
  }),
  component: Home,
});

const steps = [
  { icon: Camera, t: "Snap a photo", d: "Take a picture of the damaged road and add the locality." },
  { icon: ScanSearch, t: "Quick check", d: "An assisted check flags a possible pothole. Demo mode today." },
  { icon: Send, t: "Submit", d: "Get a report ID like RE-2026-0001 instantly." },
  { icon: ClipboardCheck, t: "Human review", d: "An admin verifies, assigns, and updates the status." },
  { icon: MapPinned, t: "Track the fix", d: "Follow every step on the timeline until resolved." },
];

function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b bg-grid">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">Civic road reporting</p>
            <h1 className="text-4xl font-bold leading-tight sm:text-6xl">See it. Report it.<br /><span className="text-primary">Track the fix.</span></h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">Potholes cause accidents, vehicle damage, and daily delays. RoadEye turns a photo into a trackable report that road teams can verify and act on.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/report" className="btn btn-amber px-6 py-3 text-base">Report a pothole <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/track" className="btn btn-outline px-6 py-3 text-base">Track a report</Link>
            </div>
          </div>
          <Card className="self-center">
            <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">City snapshot</h2><DemoTag>Demo figures</DemoTag></div>
            <dl className="grid grid-cols-2 gap-4">
              {[["1,284", "Reports filed"], ["71%", "Verified by staff"], ["9.4 days", "Avg. time to fix"], ["38", "Wards covered"]].map(([v, l]) => (
                <div key={l} className="rounded-lg bg-muted p-4"><dt className="text-xs text-muted-foreground">{l}</dt><dd className="mt-1 font-display text-2xl font-bold">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-muted-foreground">Illustrative numbers for presentation only — not real city data.</p>
          </Card>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold sm:text-3xl">How it works</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.t}><Card className="h-full">
              <div className="mb-3 flex items-center justify-between"><s.icon className="h-6 w-6 text-primary" /><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span></div>
              <h3 className="font-semibold">{s.t}</h3><p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
            </Card></li>
          ))}
        </ol>
      </section>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center">
          <div><h2 className="text-2xl font-bold">Honest by design</h2><p className="mt-2 max-w-xl opacity-80">The photo check is a labelled demo, every report is verified by a person, and we never say a road is safe based on a picture.</p></div>
          <Link to="/about" className="btn btn-amber">Read our limitations</Link>
        </div>
      </section>
    </>
  );
}
