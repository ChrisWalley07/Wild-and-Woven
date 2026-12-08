import type { Metadata } from "next";
import { StageStub } from "@/components/layout/StageStub";

export const metadata: Metadata = {
  title: "Enquire",
};

export default function EnquirePage() {
  return (
    <StageStub
      title="Enquire"
      description="[PLACEHOLDER] Enquiry experience with Hailo / studio integration per owner instructions — Stage 2."
    />
  );
}
