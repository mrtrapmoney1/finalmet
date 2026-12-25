import Link from "next/link";
import { POSTS } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Figure } from "@/components/ui/Figure";
import { CTA } from "@/components/sections/CTA";
import styles from "./page.module.css";

export const metadata = pageMeta({
  title: "Blog: short answers about repairs and who pays",
  description:
    "Short, sourced articles from our Lincoln repair shop: who pays for a repair, what to check first, and when to stop using a machine.",
  path: "/blog",
});

const trail: Crumb[] = [
  { name: "Home", path: "" },
  { name: "Blog", path: "/blog" },
];

/** One lead story, then the rest as headlines. */
export default function BlogPage() {
  const [lead, ...rest] = POSTS;
  if (!lead) return null;

  return (
    <>
      <script {...jsonLdScript(breadcrumbJsonLd(trail))} />
      <section className={styles.front}>
        <div className={`container ${styles.inner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            Blog<span className="dot">.</span>
          </h1>
          <p className={styles.lede}>
            One question at a time, with links to where each fact comes from.
          </p>

          <article className={styles.lead}>
            <Figure
              name={lead.photo}
              alt=""
              ratio={16 / 10}
              priority
              sizes="(min-width: 900px) 55vw, 100vw"
            />
            <div>
              <h2 className={styles.leadTitle}>
                <Link href={`/blog/${lead.slug}`}>{lead.title}</Link>
              </h2>
              <p className={styles.leadDek}>{lead.dek}</p>
            </div>
          </article>

          <ul className={styles.list}>
            {rest.map((post) => (
              <li key={post.slug} className={styles.item}>
                <h2 className={styles.itemTitle}>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className={styles.itemDek}>{post.dek}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTA photo="tools" />
    </>
  );
}
