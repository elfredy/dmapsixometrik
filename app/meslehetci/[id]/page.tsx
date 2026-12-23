import { Shell } from "@/components/Shell";
import { CounselorLive } from "@/components/CounselorLive";

export default async function CounselorLivePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Shell>
      <CounselorLive sessionId={id} />
    </Shell>
  );
}
