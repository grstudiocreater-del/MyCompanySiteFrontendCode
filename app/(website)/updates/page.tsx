import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { InnerClosingCta } from "@/components/sections/InnerClosingCta";
import { ChangelogFeed } from "@/components/updates/ChangelogFeed";
import { changelogEntries } from "@/data/changelog";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Updates & Changelog",
  description: "Release notes, closed-testing tracks, and product updates for GR Studio Creator apps.",
  path: "/updates",
});

export default function UpdatesPage() {
  return (
    <>
      <PageHeader
        eyebrow="GR // Release Notes"
        title="Product Updates &amp; Changelog."
        description="Track active releases, closed-testing beta tracks, and engineering milestones across our Google Play applications."
        aside={
          <div className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/75 p-4 backdrop-blur-md">
            <p className="font-mono text-[10px] tracking-wider text-[#65D9E8] uppercase">Active Tracks</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">
              {String(changelogEntries.length).padStart(2, "0")} Apps
            </p>
          </div>
        }
      />

      <ChangelogFeed entries={changelogEntries} />

      <InnerClosingCta
        eyebrow="GR // Early Access"
        title="WANT TO TEST UPCOMING RELEASES?"
        description="Request closed-testing beta access on any beta app page or send us your feedback."
      />
    </>
  );
}
