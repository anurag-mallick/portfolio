import type { Metadata } from "next";
import { Footer, Header } from "@/components/home/Chrome";
import { AppIndex } from "@/components/home/AppIndex";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lab | Anurag Mallick",
  description: "Interactive simulators for payroll, logistics and system design, plus a few games.",
  alternates: { canonical: `${site.url}/apps/` },
};

export default function LabPage() {
  return (
    <div className="site">
      <Header />
      <main className="band labindex">
        <h1>Lab</h1>
        <p className="lead">Working simulators for payroll, logistics and system design, plus a few games. They run in your browser on sample data.</p>
        <AppIndex />
      </main>
      <Footer />
    </div>
  );
}
