import Link from "next/link";
import { Shell } from "@/components/Shell";
import { ResultLoader } from "@/components/ResultLoader";

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Shell
      aside={
        <Link className="rounded-full bg-pine px-3 py-2 text-white" href={`/meslehetci/${id}`}>
          Məsləhətçi görünüşü
        </Link>
      }
    >
      <ResultLoader sessionId={id} mode="citizen" />
    </Shell>
  );
}
