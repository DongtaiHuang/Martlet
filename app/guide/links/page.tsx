import { MartletNav } from "@/components/layout/MartletNav";
import { FeedViewToggle } from "@/components/feed/FeedViewToggle";
import { UsefulLinks } from "@/components/guide/UsefulLinks";

const title = "Useful McGill links";
export const metadata = { title };

export default function LinksPage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
        <FeedViewToggle view="links" />
        <h1 className="mt-8 text-3xl font-extrabold tracking-tight">{title}</h1>
        <UsefulLinks />
      </main>
    </div>
  );
}
