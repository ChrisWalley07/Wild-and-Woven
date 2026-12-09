import { Container } from "@/components/layout/Container";
import {
  EditorialGrid,
  EditorialGridCell,
} from "@/components/layout/EditorialGrid";
import { MediaImage } from "@/components/media/MediaImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { RevealImage } from "@/components/motion/RevealImage";
import { BodyText, Meta } from "@/components/typography/Type";
import type { HomePerspectivesContent } from "@/lib/types/homepage";
import type { Founder } from "@/lib/types/cms";

type Props = {
  content: HomePerspectivesContent;
  founders: Founder[];
};

export function HomeTwoPerspectives({ content, founders }: Props) {
  return (
    <section
      className="bg-sand-light text-ink py-[var(--spacing-section)]"
      aria-labelledby="home-perspectives-heading"
    >
      <Container>
        <FadeIn className="mx-auto max-w-[40rem] text-center mb-14 md:mb-20">
          <p className="type-accent text-ink mb-4">{content.eyebrow}</p>
          <h2 id="home-perspectives-heading" className="type-section mb-5">
            {content.heading}
          </h2>
          <BodyText size="lg" className="mx-auto max-w-md">
            {content.body}
          </BodyText>
        </FadeIn>

        <div className="space-y-[var(--spacing-section-sm)]">
          {founders.map((founder, index) => {
            const reverse = index % 2 === 1;
            const image = founder.portrait ?? founder.workingImage;
            const secondary = founder.workingImage;

            return (
              <EditorialGrid key={founder.id} reverse={reverse} offset>
                <EditorialGridCell>
                  <RevealImage>
                    <div className="relative aspect-[3/4] overflow-hidden mb-4">
                      <MediaImage
                        asset={image}
                        alt={image?.alt || founder.name}
                        fill
                        sizes="(max-width:768px) 100vw, 45vw"
                        className="object-cover"
                      />
                    </div>
                    {secondary && secondary.id !== image?.id ? (
                      <div className="relative aspect-[16/10] overflow-hidden w-[85%] ml-auto -mt-10 md:-mt-16">
                        <MediaImage
                          asset={secondary}
                          alt={secondary.alt || `${founder.name} working`}
                          fill
                          sizes="(max-width:768px) 80vw, 35vw"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                  </RevealImage>
                </EditorialGridCell>
                <EditorialGridCell className="flex flex-col justify-end pb-4 md:pb-10">
                  <FadeIn delay={0.06}>
                    <Meta className="mb-3">{founder.role}</Meta>
                    <h3 className="font-serif text-[clamp(1.75rem,1.2rem+1.8vw,2.5rem)] mb-4">
                      {founder.name}
                    </h3>
                    <BodyText className="prose-measure">{founder.bio}</BodyText>
                  </FadeIn>
                </EditorialGridCell>
              </EditorialGrid>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
