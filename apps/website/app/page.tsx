import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <p className="mb-4 text-sm font-medium text-zinc-500">
          AUTOMATION MADE SIMPLE
        </p>

        <h1 className="text-6xl font-bold tracking-tight">Rulefy</h1>

        <p className="mt-6 text-lg text-zinc-500">
          An open-source automation platform for Telegram Business.
        </p>

        <div className="mt-10 flex justify-center gap-6 text-sm">
          <Link href="/legal/privacy" className="underline">
            Privacy Policy
          </Link>

          <Link href="/legal/terms" className="underline">
            Terms of Service
          </Link>

          <Link
            href="https://github.com/thekust/rulefybot"
            className="underline"
            target="_blank"
          >
            GitHub
          </Link>
        </div>
      </div>
    </main>
  );
}
