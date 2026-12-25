import Link from "next/link";
import { postsLinkingTo } from "@/lib/blog";
import { Icon } from "@/components/ui/Icon";
import styles from "./GuidePage.module.css";

/**
 * Posts that link to this page, linked back from it. Built from the posts'
 * own links, so the two directions can't drift apart. Renders nothing when no
 * post points here.
 */
export function FromTheBlog({ path }: { path: string }) {
  return postsLinkingTo(path).map((post) => (
    <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.moreFootLink}>
      {post.title}
      <Icon name="arrow" size={16} />
    </Link>
  ));
}
