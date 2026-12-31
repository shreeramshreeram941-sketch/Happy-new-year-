import { HomeClient } from '@/components/HomeClient';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string; from?: string; to?: string }>;
}) {
  const resolved = await searchParams;
  return (
    <HomeClient
      initialTemplate={resolved?.template}
      initialFrom={resolved?.from}
      initialTo={resolved?.to}
    />
  );
}
