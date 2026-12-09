/** Stored source kinds. Null in the database means unattributed. */
export const CUSTOMER_SOURCE_KINDS = ["telegram_campaign", "referral", "marketing"] as const;

export type CustomerSourceKind = (typeof CUSTOMER_SOURCE_KINDS)[number];

export type ParsedCustomerSource = {
  kind: CustomerSourceKind;
  key: string;
};

const SOURCE_KEY = /^[A-Za-z0-9_-]{1,64}$/;

const PREFIXES: ReadonlyArray<readonly [string, CustomerSourceKind]> = [
  ["referral_", "referral"],
  ["ref_", "referral"],
  ["mkt_", "marketing"],
  ["src_", "marketing"],
];

/**
 * Parse a Telegram `start_param` that was already HMAC-verified inside initData.
 * Returns null for missing or malformed values. Never throws.
 *
 * Prefixes (lowercase):
 * - `ref_` / `referral_` → referral
 * - `mkt_` / `src_` → marketing
 * - any other `[A-Za-z0-9_-]{1,64}` token → telegram campaign
 */
export function parseTelegramStartParam(
  raw: string | null | undefined,
): ParsedCustomerSource | null {
  if (typeof raw !== "string") {
    return null;
  }
  const value = raw.trim();
  if (!value || value.length > 64) {
    return null;
  }

  const lower = value.toLowerCase();
  for (const [prefix, kind] of PREFIXES) {
    if (!lower.startsWith(prefix)) {
      continue;
    }
    const key = value.slice(prefix.length);
    if (!SOURCE_KEY.test(key)) {
      return null;
    }
    return { kind, key };
  }

  if (!SOURCE_KEY.test(value)) {
    return null;
  }
  return { kind: "telegram_campaign", key: value };
}

/** Presentation-only label for customers with no recorded acquisition param. */
export const CUSTOMER_SOURCE_UNTRACKED_LABEL = "Direct / Untracked";

/** Tooltip for Direct / Untracked rows in Admin Customers + Insights. */
export const CUSTOMER_SOURCE_UNTRACKED_TOOLTIP =
  "These customers arrived without a recorded acquisition tracking parameter.";

/**
 * Admin label. Missing or unrecognized attribution stays untracked — never guessed.
 * Database `source_kind` / `source_key` values are unchanged.
 */
export function customerSourceLabel(
  kind: string | null | undefined,
  key: string | null | undefined,
): string {
  const safeKey = key?.trim();
  if (!safeKey) {
    return CUSTOMER_SOURCE_UNTRACKED_LABEL;
  }
  if (kind === "referral") {
    return `Referral · ${safeKey}`;
  }
  if (kind === "marketing") {
    return `Marketing · ${safeKey}`;
  }
  if (kind === "telegram_campaign") {
    return `Telegram · ${safeKey}`;
  }
  return CUSTOMER_SOURCE_UNTRACKED_LABEL;
}

export function customerSourceKindLabel(kind: string | null | undefined): string {
  if (kind === "referral") {
    return "Referral";
  }
  if (kind === "marketing") {
    return "Marketing";
  }
  if (kind === "telegram_campaign") {
    return "Telegram";
  }
  return CUSTOMER_SOURCE_UNTRACKED_LABEL;
}

export function isUntrackedCustomerSourceLabel(label: string): boolean {
  return label === CUSTOMER_SOURCE_UNTRACKED_LABEL;
}
