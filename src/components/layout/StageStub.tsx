import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

/** Minimal public route placeholder until Stage 2 page builds. */
export function StageStub({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="py-24 md:py-32">
      <Container className="max-w-2xl">
        <p className="nav-label mb-3">Stage 2</p>
        <h1 className="font-serif text-[clamp(2rem,7vw,3.5rem)] text-balance mb-4">
          {title}
        </h1>
        <p className="text-lg text-charcoal/75 mb-8">{description}</p>
        <Button href="/" variant="secondary">
          Back home
        </Button>
      </Container>
    </section>
  );
}
