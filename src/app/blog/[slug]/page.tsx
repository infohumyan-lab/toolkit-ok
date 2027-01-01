import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { articles } from "@/data/blog";
import { tools } from "@/data/tools";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt, type: "article" },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const tool = tools.find((item) => item.slug === article.toolSlug);
  if (!tool) notFound();
  const wordCount = [
    article.introduction,
    ...article.sections.map((section) => section.body),
    ...article.steps,
    article.takeaway,
  ].join(" ").split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <main className="container section">
      <article className="editorial-article">
        <Link className="editorial-back" href="/blog">
          <ArrowLeft size={16} /> All guides
        </Link>
        <div className="editorial-meta">
          <span>{article.category}</span>
          <span><Clock3 size={14} /> {readingTime} min read</span>
          <span>Updated January 2027</span>
        </div>
        <h1>{article.title}</h1>
        <p className="editorial-introduction">{article.introduction}</p>

        <Link className="editorial-tool-link" href={`/tools/${tool.slug}`}>
          Open {tool.name} <ArrowRight size={17} />
        </Link>

        {article.sections.map((section) => (
          <section className="editorial-section" key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        <section className="editorial-steps">
          <h2>Quick workflow</h2>
          <ol>
            {article.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>

        <aside className="editorial-takeaway">
          <strong>Key takeaway</strong>
          <p>{article.takeaway}</p>
        </aside>
        <p className="editorial-disclaimer">
          Guides provide general information, not legal, financial, medical or security advice.
          Check source documents and the requirements of the service you are using.
        </p>
      </article>
    </main>
  );
}
