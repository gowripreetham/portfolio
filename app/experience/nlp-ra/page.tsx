import type { Metadata } from "next";
import DetailPage from "@/components/detail/DetailPage";
import { experiences } from "@/content/experience";

const e = experiences.find((x) => x.slug === "nlp-ra")!;

export const metadata: Metadata = {
  title: "NLP & Text Mining RA · Gowri Preetam",
  description: e.tagline,
};

export default function NlpRAPage() {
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
