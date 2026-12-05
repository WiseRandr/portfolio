import { caseStudies } from "@/data/case-studies";
import { CaseStudyCard } from "../CaseStudyCard";
import { Container } from "../Container";
import { SectionHeading } from "../SectionHeading";

// Cards follow the order in src/data/case-studies.ts: newest to oldest by
// project end date (COMIN, Marlow Navigation, FLYDESK, Opcadia).
export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading id="work-title" eyebrow="Selected work" title="Products, contributions, and technical decisions" />
        <div className="grid gap-5 md:grid-cols-2">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      </Container>
    </section>
  );
}
