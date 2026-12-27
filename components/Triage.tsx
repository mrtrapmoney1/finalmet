"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { BUSINESS, SERVICES } from "@/lib/business";
import type { TriageSymptom } from "@/lib/symptoms";
import type { ApplianceSlug, TriageBrandHint } from "@/lib/brands";
import { prepare, rank, type Candidate } from "@/lib/match";
import { brandIn } from "@/lib/brand-hint";
import { track } from "@/lib/track";
import { Icon } from "@/components/ui/Icon";
import styles from "./Triage.module.css";

/**
 * The facts that decide whether someone calls, per service.
 *
 * Deliberately no dollar figure here: whether this costs anything depends on
 * coverage we don't know yet — a home warranty, an extended plan, or a
 * manufacturer warranty can make it free, and the fee is credited toward the
 * repair either way. Stating a number this early either overstates the cost
 * for a covered visitor or reads as a bait-and-switch to an uncovered one.
 * The FAQ's diagnostic-cost answer is where the real numbers belong, for
 * people who've already established they're paying out of pocket.
 */
function answerFor(symptom: TriageSymptom) {
  const service = SERVICES.find((s) => s.slug === symptom.service)!;
  const inHome = service.delivery === "in-home";
  return {
    service,
    delivery: inHome
      ? "We come to you, in-home across 200+ zip codes."
      : "Drop-off at our Lincoln shop. No appointment needed during hours.",
    // Audio is capacity-constrained and customer-strategy.md is explicit that
    // the wait gets stated plainly rather than buried.
    wait: symptom.service === "audio" ? "Audio work typically runs 1–3 months." : null,
  };
}

/**
 * "What broke?" — the front door.
 *
 * Someone arrives with one broken object and one question. They type it the way
 * they'd say it on the phone; this answers the three things that decide whether
 * they call: do we fix it, do we come to you or do you come to us, and what
 * does looking at it cost.
 *
 * Matching runs against the symptom list, the brands, and the glossary synonyms
 * (see `symptomCandidates`, called by the server parent), so "sound but no
 * picture" and "lg washer not spinning" both land.
 *
 * Progressive enhancement: `SymptomIndex` server-renders the full symptom list
 * as real links on the same page. With no JS the search box is inert but every
 * symptom remains browsable and crawlable — the same contract as ZipChecker.
 */
/** How long typing must pause before the search counts as finished. */
const SEARCH_SETTLED_MS = 1500;

interface TriageProps {
  /** From `symptomCandidates()` on the server, so lib/symptoms.ts and
   *  lib/glossary.ts never ship in this client bundle. */
  candidates: readonly Candidate<TriageSymptom>[];
  /** slug -> field-note TL;DR, passed down for the same reason. */
  tldrs?: Readonly<Record<string, string>>;
  /** From `triageBrandHints()` on the server: names a brand we're authorized
   *  for when the query mentions one. */
  brandHints?: readonly TriageBrandHint[];
  applianceOf?: Readonly<Record<string, ApplianceSlug>>;
  className?: string;
}

export function Triage({
  candidates,
  tldrs = {},
  brandHints = [],
  applianceOf = {},
  className = "",
}: TriageProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const searched = useRef(false);
  const listId = useId();
  const inputId = useId();
  // Normalize and tokenize every phrase once, not on every keystroke.
  const prepared = useMemo(() => prepare(candidates), [candidates]);

  const results = query.trim() ? rank(query, prepared) : [];
  const open = results.length > 0;

  function onChange(value: string) {
    setQuery(value);
    setActive(-1);
  }

  // One event per visit, once typing pauses: whether the search gets used, and
  // the misses, which are demand we don't answer yet. Digits are removed so a
  // phone, address or claim number typed here never reaches Google.
  const topSlug = results[0]?.item.slug ?? "none";
  useEffect(() => {
    const typed = query.trim();
    if (searched.current || typed.length < 3) return;
    const id = window.setTimeout(() => {
      searched.current = true;
      track("triage_search", { query: typed.replace(/\d+/g, "#").slice(0, 60), answer: topSlug });
    }, SEARCH_SETTLED_MS);
    return () => window.clearTimeout(id);
  }, [query, topSlug]);

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setQuery("");
      setActive(-1);
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i <= 0 ? results.length - 1 : i - 1));
    }
  }

  const selectedResult = active >= 0 ? results[active] : results[0];
  // Tier 2 in lib/match.ts (a phrase containing the query, or vice versa) and
  // above is a real match; below that is token-overlap-only and should say so
  // rather than answering "yes" with the same confidence as an exact hit.
  const confident = (selectedResult?.score ?? 0) >= 600;
  // "samsung" alone names no problem, but it still deserves a yes.
  const brandOnly = open ? undefined : brandIn(query, null, brandHints);

  const announcement = selectedResult
    ? `${confident ? "" : "Closest match: "}${selectedResult.item.label}. The answer is below.`
    : brandOnly
      ? `We're an authorized ${brandOnly.name} servicer. Add what it's doing.`
      : query.trim()
        ? `Not listed. Call ${BUSINESS.phone} and describe it.`
        : "";
  const hint = selectedResult ? brandIn(query, selectedResult.item.service, brandHints) : undefined;
  const hintAppliance = selectedResult ? applianceOf[selectedResult.item.slug] : undefined;
  const brand = hint && {
    name: hint.name,
    href:
      hintAppliance && hint.appliances?.includes(hintAppliance)
        ? `${hint.href}/${hintAppliance}`
        : hint.href,
  };

  return (
    <div className={`${styles.wrap} ${className}`}>
      <label htmlFor={inputId} className={styles.label}>
        What&apos;s it doing? Get a straight answer
      </label>

      <input
        id={inputId}
        type="text"
        className={styles.input}
        placeholder="e.g. washer won't spin"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        aria-autocomplete="list"
        autoComplete="off"
      />

      {brandOnly && (
        <p className={styles.miss}>
          Yes. We&apos;re an authorized {brandOnly.name} servicer. Add what it&apos;s doing, or see{" "}
          <Link href={brandOnly.href} className={styles.missLink}>
            {`${brandOnly.name} repair`}
          </Link>
          .
        </p>
      )}

      {/* The matcher knows separate machines only, and their advice can be wrong for one drum. */}
      {/\bcombo\b/i.test(query) && /wash|dry|laundry|spin/i.test(query) && (
        <p className={styles.miss}>
          Washer-dryer combo? See{" "}
          <Link href="/appliance/washer-dryer-combo-repair" className={styles.missLink}>
            washer-dryer combo repair
          </Link>{" "}
          first: it can differ from separate machines.
        </p>
      )}

      {query.trim() && !open && !brandOnly && (
        <p className={styles.miss}>
          We may still fix it, that one just isn&apos;t listed yet. Call{" "}
          <a href={BUSINESS.phoneHref} className={styles.missLink}>
            {BUSINESS.phone}
          </a>{" "}
          and describe it.
        </p>
      )}

      {open && (
        <ul className={styles.results} id={listId} role="listbox" aria-label="Matching problems">
          {results.map((r, i) => (
            <li
              key={r.item.slug}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === (active >= 0 ? active : 0)}
              className={`${styles.result} ${styles.resultBtn}`}
              data-active={i === (active >= 0 ? active : 0)}
              // An option's children are presentational in the ARIA combobox
              // pattern, so no nested <button>: the option itself is the target
              // and arrow keys on the input are the keyboard path.
              onClick={() => setActive(i)}
            >
              {r.item.label}
            </li>
          ))}
        </ul>
      )}

      {/* Always mounted, so screen readers announce every change. Short on
          purpose: arrowing through results must not re-read a paragraph. */}
      <p className="sr-only" role="status">
        {announcement}
      </p>

      {selectedResult && (
        <Answer
          symptom={selectedResult.item}
          confident={confident}
          tldr={tldrs[selectedResult.item.slug]}
          brand={brand || undefined}
        />
      )}
    </div>
  );
}

function Answer({
  symptom,
  confident,
  tldr,
  brand,
}: {
  symptom: TriageSymptom;
  confident: boolean;
  tldr?: string;
  /** Set when the query names a brand we're authorized for. */
  brand?: { name: string; href: string };
}) {
  const { service, delivery, wait } = answerFor(symptom);

  return (
    <div className={styles.answer}>
      {confident ? (
        <p className={styles.answerHead}>
          <Icon name="check" size={18} className={styles.answerIcon} />
          {brand
            ? `Yes. We're an authorized ${brand.name} servicer.`
            : `Yes, that's ${service.title.toLowerCase()}.`}
        </p>
      ) : (
        <>
          <p className={`${styles.answerHead} ${styles.answerHeadWeak}`}>
            <Icon name="wrench" size={18} className={styles.answerIconWeak} />
            Closest match: {symptom.label.toLowerCase()}.
          </p>
          <p className={styles.answerHint}>
            Not quite it? Call{" "}
            <a href={BUSINESS.phoneHref} className={styles.missLink}>
              {BUSINESS.phone}
            </a>{" "}
            and describe it directly.
          </p>
        </>
      )}

      {/* Leads with what we actually know about this problem, before cost or
          logistics — a visitor deciding whether to let someone into their
          house needs evidence we know the equipment first, not a price and a
          phone number. See DECISIONS.md 2026-09-21 for why this was
          reordered from the bottom of the card. */}
      <div className={styles.diagnosis}>
        <p className={styles.diagnosisLabel}>
          <Icon name="chip" size={14} />
          {tldr ? "The short answer" : "What we’d check first"}
        </p>
        <p className={styles.diagnosisText}>{tldr ?? symptom.checks}</p>
        {tldr && (
          <Link href={`/fix/${symptom.slug}`} className={styles.more}>
            What to check yourself
            <Icon name="arrow" size={16} />
          </Link>
        )}
      </div>

      <dl className={styles.facts}>
        <div className={styles.fact}>
          <dt className={styles.factLabel}>How it works</dt>
          <dd className={styles.factValue}>{delivery}</dd>
        </div>
        <div className={styles.fact}>
          <dt className={styles.factLabel}>What it costs</dt>
          <dd className={styles.factValue}>
            Depends on coverage. Usually free if a warranty applies; otherwise a diagnostic fee, credited toward the repair.
          </dd>
        </div>
        {wait && (
          <div className={styles.fact}>
            <dt className={styles.factLabel}>Turnaround</dt>
            <dd className={styles.factValue}>{wait}</dd>
          </div>
        )}
      </dl>

      <div className={styles.actions}>
        <a href={BUSINESS.phoneHref} className={styles.call}>
          <Icon name="phone" size={18} />
          {BUSINESS.phone}
        </a>
        <Link href={brand?.href ?? `/${service.slug}`} className={styles.more}>
          {brand ? `${brand.name} ${service.title}` : service.title}
          <Icon name="arrow" size={16} />
        </Link>
      </div>
    </div>
  );
}
