import type { Metadata } from "next";
import { StageStub } from "@/components/layout/StageStub";

export const metadata: Metadata = {
  title: "The Work",
};

export default function WorkPage() {
  return (
    <StageStub
      title="The Work"
      description="[PLACEHOLDER] Portfolio and collections page — full editorial layout in Stage 2."
    />
  );
}
