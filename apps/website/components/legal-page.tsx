import Link from "next/link";
import { readFile } from "node:fs/promises";
import path from "node:path";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface LegalPageProps {
  title: string;
  description: string;
  fileName: "PRIVACY_POLICY.md" | "TERMS_OF_SERVICE.md";
}

export async function LegalPage({
  title,
  description,
  fileName,
}: LegalPageProps) {
  "use cache";
  
  const filePath = path.join(
    process.cwd(),
    "../../docs/legal",
    fileName,
  );

  const content = await readFile(filePath, "utf8");

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-20">
      <header className="mb-12">
        <Link href="/" className="text-sm font-semibold text-zinc-500">
          ← Rulefy
        </Link>

        <p className="mt-4 text-zinc-500">{description}</p>
      </header>

      <article className="
        space-y-5 text-base leading-7 text-[#F2EBDD]
        [&_h1]:mt-10 [&_h1]:text-3xl [&_h1]:font-bold
        [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold
        [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold
        [&_p]:my-4
        [&_ul]:list-disc [&_ul]:pl-6
        [&_ol]:list-decimal [&_ol]:pl-6
        [&_li]:my-2
        [&_a]:text-blue-600 [&_a]:underline
        [&_strong]:font-semibold
      ">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {content}
        </ReactMarkdown>
      </article>

      <footer className="mt-16 border-t pt-6 text-sm text-zinc-400">
        © {new Date().getFullYear()} Rulefy
      </footer>
    </main>
  );
}