import type {
  WeddingLocationType,
  WeddingMediaKind,
  WeddingStory,
} from "@/lib/types/cms";

export type PortfolioFilter =
  | "all"
  | WeddingLocationType
  | WeddingMediaKind;

export const PORTFOLIO_FILTERS: { id: PortfolioFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "south_africa", label: "South Africa" },
  { id: "international", label: "International destinations" },
  { id: "photography", label: "Photography" },
  { id: "film", label: "Films" },
];

export function filterWeddingStories(
  stories: WeddingStory[],
  filter: PortfolioFilter,
): WeddingStory[] {
  if (filter === "all") return stories;
  if (filter === "south_africa" || filter === "international") {
    return stories.filter((story) => story.locationType === filter);
  }
  return stories.filter((story) => story.mediaKinds.includes(filter));
}
