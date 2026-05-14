import { notFound } from "next/navigation";
import { getLead } from "@/actions/leads";
import LeadDetail from "@/components/admin/LeadDetail";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const lead = await getLead(id);
  return {
    title: lead ? `${lead.name ?? "Lead"} | Summit Roofing Admin` : "Lead Not Found",
  };
}

export default async function LeadPage({ params }: PageProps) {
  const { id } = await params;
  const lead = await getLead(id);

  if (!lead) notFound();

  return <LeadDetail lead={lead} />;
}
