import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { MartletNav } from "@/components/layout/MartletNav";
import { GuideBrowser } from "@/components/guide/GuideBrowser";

export const metadata: Metadata = { title: "Campus guide · McGill Martlet" };

const links = [
  { label: "McGill University", href: "https://www.mcgill.ca/" },
  { label: "myCourses", href: "https://mycourses2.mcgill.ca/d2l/loginh/" },
  { label: "Minerva", href: "https://horizon.mcgill.ca/pban1/twbkwbis.P_WWWLogin" },
  { label: "McGill IT help · KB0010785", href: "https://mcgill.service-now.com/itportal?id=kb_article_view&sysparm_article=KB0010785" },
  { label: "Rate My Professors", href: "https://www.ratemyprofessors.com/search/schools?q=mcgill" },
  { label: "McGill Courses", href: "https://mcgill.courses/explore" },
];

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Campus guide</h1>
        <p className="mt-2 text-ink-muted">
          Step-by-step how-tos and quick tips for life at McGill. For dates, fees and rules, the linked official page always wins.
        </p>
        <section id="useful-links" aria-labelledby="useful-links-heading" className="mt-6 scroll-mt-24">
          <h2 id="useful-links-heading" className="text-xl font-bold">Useful McGill links</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="flex min-h-12 items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-semibold hover:border-brand focus-visible:outline-2 focus-visible:outline-focus">
                  {label}
                  <ArrowUpRight aria-hidden="true" size={16} className="shrink-0 text-ink-muted" />
                </a>
              </li>
            ))}
          </ul>
        </section>
        <GuideBrowser />
      </main>
    </div>
  );
}
