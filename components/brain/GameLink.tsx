import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { isInternal } from "@/lib/brain";

const style = "inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand-ink hover:underline focus-visible:outline-2 focus-visible:outline-focus";

/** Our own games open here; the others open on their site in a new tab. */
export function GameLink({ name, url }: { name: string; url: string }) {
  if (isInternal(url)) return <Link href={url} className={style}>{name}</Link>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={style}>
      {name}<ExternalLink aria-hidden="true" size={13} className="shrink-0 text-ink-subtle" /><span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
