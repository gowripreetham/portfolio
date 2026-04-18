import type { Metadata } from "next";
import DetailPage from "@/components/detail/DetailPage";
import { projects } from "@/content/projects";

const p = projects.find((x) => x.slug === "rag-system")!;

export const metadata: Metadata = {
  title: "Production RAG System · Gowri Preetam",
  description: p.tagline,
};

export default function RagSystemPage() {
  return (
    <DetailPage
      breadcrumb={p.breadcrumb}
      backHash={p.backHash}
      eyebrow={p.detailEyebrow}
      h1={p.detailH1}
      h1Acc={p.detailH1Acc}
      h1AccSuffix={p.detailH1AccSuffix}
      tagline={p.tagline}
      badges={p.badges}
      githubUrl={p.githubUrl}
      sections={p.sections}
      footerMeta={p.footerMeta}
    />
  );
}
