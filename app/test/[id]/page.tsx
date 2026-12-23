import { Shell } from "@/components/Shell";
import { TestClient } from "@/components/TestClient";

export default async function TestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Shell>
      <TestClient sessionId={id} />
    </Shell>
  );
}
