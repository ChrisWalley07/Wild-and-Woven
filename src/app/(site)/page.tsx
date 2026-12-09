import type { Metadata } from "next";
import { HomeApproach } from "@/components/home/HomeApproach";
import { HomeAvailability } from "@/components/home/HomeAvailability";
import { HomeEnquiry } from "@/components/home/HomeEnquiry";
import { HomeFeaturedWeddings } from "@/components/home/HomeFeaturedWeddings";
import { HomeFilmFeature } from "@/components/home/HomeFilmFeature";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntroduction } from "@/components/home/HomeIntroduction";
import { HomeTestimonials } from "@/components/home/HomeTestimonials";
import { HomeTwoPerspectives } from "@/components/home/HomeTwoPerspectives";
import { PageFade } from "@/components/motion/PageFade";
import { getHomepageContent } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomepageContent();
  const title = home.seoTitle ?? "WILD & WOVEN";
  const description =
    home.seoDescription ??
    "Two perspectives. One extraordinary story. Wedding photography and cinematography from South Africa and beyond.";

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: absoluteUrl("/"),
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl("/"),
      type: "website",
    },
  };
}

/**
 * Complete homepage — all copy/media/CTAs from the CMS data layer.
 * Admin editing UI is a later stage; loaders + schema are ready for it.
 */
export default async function HomePage() {
  const home = await getHomepageContent();

  return (
    <PageFade>
      <HomeHero
        content={home.hero}
        video={home.heroVideo}
        poster={home.heroPoster}
        fallback={home.heroFallback}
      />
      <HomeIntroduction content={home.intro} />
      <HomeFeaturedWeddings
        content={home.featured}
        stories={home.featuredStories}
      />
      <HomeFilmFeature
        content={home.film}
        still={home.filmStill}
        video={home.filmVideo}
      />
      <HomeTwoPerspectives
        content={home.perspectives}
        founders={home.founders}
      />
      <HomeApproach content={home.approach} />
      <HomeAvailability
        content={home.availability}
        weddingsPerMonth={home.weddingsPerMonth}
      />
      <HomeTestimonials
        content={home.testimonialsHeading}
        testimonials={home.testimonials}
      />
      <HomeEnquiry content={home.enquiry} />
    </PageFade>
  );
}
