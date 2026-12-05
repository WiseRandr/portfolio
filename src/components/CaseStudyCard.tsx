import Link from "next/link";
import type { CaseStudy } from "@/data/case-studies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/work/${study.slug}/`}
      className="group flex flex-col rounded-2xl border border-line p-6 transition-colors hover:border-ink-faint"
    >
      <div className="flex items-center justify-between text-sm text-ink-faint">
        <span>{study.company}</span>
        <span>{study.period}</span>
      </div>
      <h3 className="mt-4 font-serif text-2xl leading-snug tracking-tight">{study.title}</h3>
      <p className="mt-3 flex-1 text-ink-muted">{study.summary}</p>
      {/* Label and link stack until every card has room for both on one row,
          so all four cards end the same way at every width. */}
      <div className="mt-6 flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
        <span className="whitespace-nowrap rounded-full bg-accent-soft px-3 py-1 text-sm text-accent">
          {study.highlight}
        </span>
        <span className="whitespace-nowrap text-sm font-medium text-ink group-hover:text-accent">
          Read case study <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
