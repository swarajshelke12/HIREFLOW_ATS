const NAME_SUFFIXES = new Set(["jr", "jr.", "sr", "sr.", "ii", "iii", "iv", "phd", "md"]);

const segmenter =
  typeof Intl !== "undefined" && "Segmenter" in Intl
    ? new Intl.Segmenter("en", { granularity: "grapheme" })
    : null;

function firstGrapheme(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  if (!segmenter) return Array.from(trimmed)[0] ?? "";
  for (const { segment } of segmenter.segment(trimmed)) {
    return segment;
  }
  return "";
}

function isLetterOrDigitGrapheme(grapheme: string): boolean {
  return /[\p{L}\p{N}]/u.test(grapheme);
}

function firstReadableGrapheme(word: string): string {
  if (!segmenter) {
    for (const ch of Array.from(word)) {
      if (isLetterOrDigitGrapheme(ch)) return ch.toLocaleUpperCase();
    }
    return firstGrapheme(word).toLocaleUpperCase();
  }
  for (const { segment } of segmenter.segment(word)) {
    if (isLetterOrDigitGrapheme(segment)) return segment.toLocaleUpperCase();
  }
  return firstGrapheme(word).toLocaleUpperCase();
}

/**
 * Extracts grapheme-safe initials from a full name or fallback email.
 * Handles 1-letter names, emoji-first names, CJK, diacritics, and suffixes.
 */
export function getInitials(name?: string | null, fallbackEmail?: string | null): string {
  const normalized = (name ?? "").trim().replace(/\s+/g, " ");
  if (normalized) {
    const rawWords = normalized.split(" ").filter(Boolean);
    const readableWords = rawWords.filter(
      (w) => isLetterOrDigitGrapheme(w) && !NAME_SUFFIXES.has(w.toLowerCase()),
    );
    if (readableWords.length === 0) {
      return firstGrapheme(rawWords[0] ?? "") || "?";
    }

    if (readableWords.length === 1) {
      return firstReadableGrapheme(readableWords[0]) || "?";
    }

    const first = firstReadableGrapheme(readableWords[0]);
    const last = firstReadableGrapheme(readableWords[readableWords.length - 1]);
    return `${first}${last}` || "?";
  }

  const emailHead = (fallbackEmail ?? "").trim().split("@")[0];
  if (emailHead) {
    return firstReadableGrapheme(emailHead) || "?";
  }

  return "?";
}

const pluralRules = new Intl.PluralRules("en-US");
const numberFormatter = new Intl.NumberFormat("en-US");

/**
 * Formats an integer count with localized separators and exact singular/plural nouns.
 */
export function formatCount(count: number, singular: string, plural: string): string {
  const safeCount = Number.isFinite(count) ? count : 0;
  const formatted = numberFormatter.format(safeCount);
  const category = pluralRules.select(safeCount);
  return `${formatted} ${category === "one" ? singular : plural}`;
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

/**
 * Formats an ISO timestamp into a deterministic studio date string.
 */
export function formatDateStamp(isoString: string): string {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return "—";
  return dateFormatter.format(parsed);
}

