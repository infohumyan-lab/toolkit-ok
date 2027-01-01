import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About USToolkit",
  description:
    "Learn about USToolkit, its browser-based utilities and the practical guides published for each tool.",
};

export default function About() {
  return (
    <main className="container section">
      <article className="glass tool-panel">
        <div className="eyebrow">ABOUT USTOOLKIT</div>
        <h1>Practical tools for everyday digital work</h1>
        <p>
          USToolkit brings together focused utilities for writing, PDFs, images,
          development, SEO, email and everyday calculations. Each tool is
          designed around a specific task and includes guidance about how to
          check its result.
        </p>
        <h2>How the tools work</h2>
        <p className="muted">
          Most included tools process text or files in your browser. Temporary
          Email is different: it connects to an external mail service to create
          and refresh disposable inboxes. Read the{" "}
          <Link href="/privacy" className="gradient-text">Privacy Policy</Link>{" "}
          before using it, and never use a disposable inbox for important or
          confidential accounts.
        </p>
        <h2>Guides and editorial approach</h2>
        <p className="muted">
          Our guides explain practical workflows, common mistakes and tool
          limitations. They are general information, not a substitute for
          professional advice or the requirements of the service where you use
          an output. Visit <Link href="/blog" className="gradient-text">Guides &amp; Tutorials</Link>{" "}
          to find an article for each tool.
        </p>
        <h2>Questions or corrections</h2>
        <p className="muted">
          If you find an issue or have a suggestion, contact{" "}
          <a className="gradient-text" href="mailto:support@ustoolkit.com">
            support@ustoolkit.com
          </a>.
        </p>
      </article>
    </main>
  );
}
