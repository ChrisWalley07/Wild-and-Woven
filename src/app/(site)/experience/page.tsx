import type { Metadata } from "next";
import { StageStub } from "@/components/layout/StageStub";

export const metadata: Metadata = {
  title: "The Experience",
};

export default function ExperiencePage() {
  return (
    <StageStub
      title="The Experience"
      description="[PLACEHOLDER] Process, collections, and pricing — Stage 2."
    />
  );
}
