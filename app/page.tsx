import { ReceiptText } from "lucide-react";

export default function Home() {
  return (
    <div className="flex-1 w-full">
      <main className="mx-auto flex w-full max-w-md flex-col px-4 py-6 sm:py-8">
        <header className="flex flex-col items-center gap-2 border-b border-dashed border-border-subtle pb-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
            <ReceiptText className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
            <span>9:16 Story Receipt Maker</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            ResitVibe
          </h1>

          <p className="max-w-xs text-xs leading-relaxed text-muted">
            Generate crisp thermal receipt cards built for Instagram Stories.
          </p>
        </header>
      </main>
    </div>
  );
}
