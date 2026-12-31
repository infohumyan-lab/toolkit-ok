import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ToolWorkspace from "@/components/ToolWorkspace";
import { tools } from "@/data/tools";

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  return tool ? { title: tool.name, description: tool.description } : {};
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) notFound();

  return (
    <main className="container">
      <ToolWorkspace
        tool={{
          name: tool.name,
          description: tool.description,
          category: tool.category,
          mode: tool.mode,
        }}
      />
      <article style={{ maxWidth: 900, margin: "0 auto 55px" }}>
        <h2 style={{ fontFamily: "Space Grotesk" }}>About {tool.name}</h2>
        <p className="muted">
          {tool.description} This utility is designed to be straightforward and
          easy to use. Review outputs before relying on them for important work.
          For supported tools, processing happens in your browser.
        </p>
        <h3>How to use this tool</h3>
        <ol className="muted" style={{ lineHeight: 2 }}>
          <li>Enter text, choose files or provide the requested values.</li>
          <li>Choose the action you want to perform.</li>
          <li>Review your result, then copy or download it.</li>
        </ol>
        <h3>Frequently asked questions</h3>
        <p className="muted">
          <b>Is it free?</b> Yes. This version is free to use.
        </p>
        <p className="muted">
          <b>Do I need an account?</b> No account is required for the included
          browser-based utilities.
        </p>
      </article>
    </main>
  );
}
