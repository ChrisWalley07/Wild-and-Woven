import type { Metadata } from "next";
import { StageStub } from "@/components/layout/StageStub";

export const metadata: Metadata = {
  title: "Our Story",
};

export default function OurStoryPage() {
  return (
    <StageStub
      title="Our Story"
      description="[PLACEHOLDER] Studio story and founder profiles — Stage 2."
    />
  );
}
