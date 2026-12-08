import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { BodyText, Label, PageTitle } from "@/components/typography/Type";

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
      <Container width="prose">
        <Label className="mb-3">Stage 2</Label>
        <PageTitle className="mb-4">{title}</PageTitle>
        <BodyText size="lg" className="mb-8">
          {description}
        </BodyText>
        <Button href="/" variant="secondary">
          Back home
        </Button>
      </Container>
    </section>
  );
}
