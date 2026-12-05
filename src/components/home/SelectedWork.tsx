import { caseStudies } from "@/data/case-studies";

// Card order on the homepage only. Routes, the sitemap and the Experience
// section keep their own (chronological) order.
const FEATURED_ORDER = [
  "opcadia-php-to-nextjs",
  "comin-multi-platform-app",
  "marlow-offline-first-app",
  "flydesk-hybrid-work-scheduler",
];

const featured = [...caseStudies].sort((a, b) => rank(a.slug) - rank(b.slug));

function rank(slug: string) {
  const index = FEATURED_ORDER.indexOf(slug);
  return index === -1 ? FEATURED_ORDER.length : index;
}
import { CaseStudyCard } from "../CaseStudyCard";
import { Container } from "../Container";
import { SectionHeading } from "../SectionHeading";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading id="work-title" eyebrow="Selected work" title="Products, contributions, and technical decisions" />
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      </Container>
    </section>
  );
}
