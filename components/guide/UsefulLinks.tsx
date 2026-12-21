import { ArrowUpRight } from "lucide-react";

const links = [
  { label: "McGill University", href: "https://www.mcgill.ca/" },
  { label: "myCourses", href: "https://mycourses2.mcgill.ca/d2l/loginh/" },
  { label: "Minerva", href: "https://horizon.mcgill.ca/pban1/twbkwbis.P_WWWLogin" },
  { label: "McGill IT help · KB0010785", href: "https://mcgill.service-now.com/itportal?id=kb_article_view&sysparm_article=KB0010785" },
  { label: "Rate My Professors", href: "https://www.ratemyprofessors.com/search/schools?q=mcgill" },
  { label: "McGill Courses", href: "https://mcgill.courses/explore" },
];

export function UsefulLinks() {
  return (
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
  );
}
