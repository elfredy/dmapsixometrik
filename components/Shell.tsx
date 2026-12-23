import Link from "next/link";

export function Shell({
  children,
  aside,
}: {
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-5 sm:px-6">
      <header className="mb-6 flex items-center justify-between gap-4 border-b border-line pb-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <img
            src="/dma-logo.svg"
            alt="Dövlət Məşğulluq Agentliyi"
            className="h-10 w-auto sm:h-12"
          />
          <span className="hidden border-l border-line pl-3 sm:block">
            <span className="block font-serif text-lg leading-none">Bacarıq xəritəsi</span>
            <span className="text-xs tracking-wide text-muted">Canlı demo</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 text-sm">
          <Link className="rounded-full px-3 py-2 hover:bg-sand" href="/meslehetci">
            Məsləhətçi ekranı
          </Link>
          {aside}
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="mt-8 border-t border-line pt-4 text-xs leading-5 text-muted">
        Bu, rəhbərliyə canlı göstərmək üçün hazırlanmış demodur. Nəticə işə qəbul, müavinət və ya
        xidmətin dayandırılması üçün istifadə olunmur. Yekun qərar məsləhətçidədir. Suallar bu demo
        üçün yazılıb; beynəlxalq alətlərin rəsmi tərcüməsi deyil. Cavablar yalnız serverin müvəqqəti
        yaddaşında saxlanılır və server dayananda silinir.
      </footer>
    </div>
  );
}
