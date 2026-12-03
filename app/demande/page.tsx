import { SectorRequestForm } from "@/components/sector-request-form";
export default async function RequestPage({ searchParams }: { searchParams: Promise<{ sector?: string; offerId?: string; offer?: string }> }) {
  const params = await searchParams;
  return <SectorRequestForm sector={params.sector} offerId={params.offerId} offer={params.offer}/>;
}
