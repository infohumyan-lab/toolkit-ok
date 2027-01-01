import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { articles } from "@/data/blog";
import { tools } from "@/data/tools";

export const metadata: Metadata = {
  title: "Guides & Tutorials",
  description:
    "Practical, original guides for using USToolkit writing, PDF, image, developer, SEO, email and productivity tools.",
};

export default function Blog() {
  return (
    <main className="container section editorial-index">
      <div className="eyebrow">LEARN & IMPROVE</div>
      <h1>Guides for everyday digital tools</h1>
      <p className="editorial-index-intro">
        Step-by-step advice, practical examples and important limitations for
        getting useful results from the tools on USToolkit.
      </p>
      <div className="editorial-grid">
        {articles.map((article) => {
          const tool = tools.find((item) => item.slug === article.toolSlug);
          const wordCount = [
            article.introduction,
            ...article.sections.map((section) => section.body),
            ...article.steps,
            article.takeaway,
          ].join(" ").split(/\s+/).length;
          const readingTime = Math.max(1, Math.ceil(wordCount / 200));

          return (
            <article className="editorial-card" key={article.slug}>
              <div className="editorial-card-meta">
                <span>{article.category}</span>
                <span><Clock3 size={13} /> {readingTime} min read</span>
              </div>
              <h2><Link href={`/blog/${article.slug}`}>{article.title}</Link></h2>
              <p>{article.excerpt}</p>
              <div className="editorial-card-links">
                <Link href={`/blog/${article.slug}`}>Read guide <ArrowRight size={15} /></Link>
                {tool && <Link href={`/tools/${tool.slug}`}>Open {tool.name}</Link>}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
