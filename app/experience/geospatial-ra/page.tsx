import type { Metadata } from "next";
import DetailPage from "@/components/detail/DetailPage";
import { experiences } from "@/content/experience";

const e = experiences.find((x) => x.slug === "geospatial-ra")!;

export const metadata: Metadata = {
  title: "Geospatial Data Engineering RA · Gowri Preetam",
  description: e.tagline,
};

export default function GeospatialRAPage() {
  return (
    <DetailPage
      breadcrumb={e.breadcrumb}
      backHash={e.backHash}
      eyebrow={e.detailEyebrow}
      h1={e.detailH1}
      h1Acc={e.detailH1Acc}
      h1AccSuffix=" — RA"
      tagline={e.tagline}
      dates={e.datesFull}
      badges={e.badges}
      sections={e.sections}
      footerMeta={e.footerMeta}
    />
  );
}
