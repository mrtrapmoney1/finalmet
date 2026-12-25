import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BUSINESS } from "@/lib/business";
import { FIRST_PUBLISHED, POSTS, linksIn, postBySlug, type BlogBlock, type BlogPost } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";
import { articleJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Figure } from "@/components/ui/Figure";
import { LinkedText } from "@/components/content/LinkedText";
import { CTA } from "@/components/sections/CTA";
import styles from "./page.module.css";

/** Other posts offered at the end. */
const NEXT_LIMIT = 3;

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  if (!post) return {};
  return pageMeta({ title: post.title, description: post.dek, path: `/blog/${post.slug}` });
}

function Block({ block }: { block: BlogBlock }) {
  if ("h" in block) return <h2>{block.h}</h2>;
  if ("p" in block) {
    return (
      <p>
        <LinkedText>{block.p}</LinkedText>
      </p>
    );
  }
  return (
    <ul>
      {block.list.map((item) => (
        <li key={item}>
          <LinkedText>{item}</LinkedText>
        </li>
      ))}
    </ul>
  );
}

/** The outside pages this post links to, once each, by site name. */
function sourcesOf(post: BlogPost): { host: string; href: string }[] {
  const hrefs = [...new Set(linksIn(post).map((l) => l.href))].filter((h) => h.startsWith("https://"));
  return hrefs.map((href) => ({ href, host: new URL(href).hostname.replace(/^www\./, "") }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = postBySlug((await params).slug);
  if (!post) notFound();

  const trail: Crumb[] = [
    { name: "Home", path: "" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];
  const at = POSTS.indexOf(post);
  const next = [...POSTS.slice(at + 1), ...POSTS.slice(0, at)].slice(0, NEXT_LIMIT);
  const longDate = (day: string) => new Date(`${day}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <script {...jsonLdScript(articleJsonLd(post, FIRST_PUBLISHED), breadcrumbJsonLd(trail))} />
      <article className={styles.article}>
        <div className={`container ${styles.inner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={styles.title}>{post.title}</h1>
          <p className={styles.dek}>{post.dek}</p>
          <p className={styles.byline}>
            By <Link href="/about">{BUSINESS.name}</Link>, {BUSINESS.city}.{" "}
            {FIRST_PUBLISHED && `Published ${longDate(FIRST_PUBLISHED)}. `}
            Sources read {longDate(post.checked)}.
          </p>

          <Figure
            name={post.photo}
            ratio={16 / 8}
            priority
            sizes="(min-width: 900px) 52rem, 100vw"
            className={styles.photo}
          />

          <div className={styles.body}>
            {post.blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>

          <p className={styles.sources}>
            Outside sources:{" "}
            {sourcesOf(post).map((s, i, all) => (
              <span key={s.href}>
                <a href={s.href} rel="noopener noreferrer">
                  {s.host}
                </a>
                {i < all.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            Rules and terms change, so check the page itself before you rely on it.
          </p>

          <nav aria-labelledby="next-heading" className={styles.next}>
            <h2 id="next-heading" className={styles.nextTitle}>
              More from the blog
            </h2>
            <ul>
              {next.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>
      <CTA photo="workbench" item={post.item} />
    </>
  );
}
