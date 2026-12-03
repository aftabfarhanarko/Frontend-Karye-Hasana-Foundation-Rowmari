const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

export function normalizeDigits(input: string): string {
  return input.replace(/[০-৯]/g, (char) => {
    const idx = BENGALI_DIGITS.indexOf(char as (typeof BENGALI_DIGITS)[number]);
    return idx >= 0 ? String(idx) : char;
  });
}

export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export function formatBdt(amount: number, useBengaliDigits = true): string {
  const formatted = new Intl.NumberFormat("en-BD", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `৳ ${useBengaliDigits ? toBengaliDigits(formatted) : formatted}`;
}

export function formatBengaliDate(isoDate?: string | null): string | null {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat("bn-BD", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
}

export function resolveSafeImageUrl(
  url?: string | null,
  fallback = "/images/fallback-card.svg",
): string {
  if (!url || typeof url !== "string") return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return trimmed;
    }
  } catch {
    return fallback;
  }
  return fallback;
}
