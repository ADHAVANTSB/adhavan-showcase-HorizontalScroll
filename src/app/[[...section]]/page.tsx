import Portfolio from "@/components/Portfolio";
import { sections, type SectionId } from "@/lib/content";

function sectionFromSlug(slug?: string): SectionId {
  const href = `/${slug ?? ""}`;
  return sections.find((section) => section.href === href)?.id ?? "overview";
}

export default async function Page({
  params,
}: {
  params: Promise<{ section?: string[] }>;
}) {
  const { section } = await params;
  return <Portfolio initialSection={sectionFromSlug(section?.[0])} />;
}
