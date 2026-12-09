/**
 * In-memory wedding store for local foundation when Supabase env is unset.
 * Mutated by admin server actions; resets on process restart.
 */
import { seedStories } from "@/lib/data/seed-placeholder";
import type { WeddingStory } from "@/lib/types/cms";

let memoryStories: WeddingStory[] | null = null;

export function getMemoryStories(): WeddingStory[] {
  if (!memoryStories) {
    memoryStories = structuredClone(seedStories);
  }
  return memoryStories;
}

export function setMemoryStories(next: WeddingStory[]) {
  memoryStories = next;
}

export function resetMemoryStories() {
  memoryStories = structuredClone(seedStories);
}
