import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import styles from "./Placeholder.module.css";

interface PlaceholderProps {
  eyebrow: string;
  title: string;
  body: string;
  /** Optional extra first action — used by app/error.tsx for a "Try again" retry. */
  retry?: { label: string; onRetry: () => void };
}

/**
 * Branded interim page for routes that are linked in nav but not yet
 * fully built out, and for app/error.tsx's runtime-error boundary. Keeps
 * navigation from dead-ending in a 404 or a crash and always routes the
 * visitor to a working next step (call / contact / home).
 */
export function Placeholder({ eyebrow, title, body, retry }: PlaceholderProps) {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className={`container ${styles.inner}`}>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.body}>{body}</p>
        <div className={styles.actions}>
          {retry && (
            <Button type="button" variant="ghost" size="lg" onClick={retry.onRetry}>
              {retry.label}
            </Button>
          )}
          <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
            <Icon name="phone" size={20} />
            {BUSINESS.phone}
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Contact us
          </Button>
          <Button href="/" variant="ghost" size="lg">
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}
