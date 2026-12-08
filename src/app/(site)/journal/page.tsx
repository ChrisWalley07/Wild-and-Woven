import type { Metadata } from "next";
import { StageStub } from "@/components/layout/StageStub";

export const metadata: Metadata = {
  title: "Journal",
};

export default function JournalPage() {
  return (
    <StageStub
      title="Journal"
      description="[PLACEHOLDER] Journal index — Stage 2."
    />
  );
}
