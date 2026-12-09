/** Pure display helpers for the Insights sales-trend chart. */

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/**
 * Bar height as a percent of the plot area.
 * Zero-sales days stay flat (0). Non-zero bars use a small floor so tiny
 * amounts remain visible next to large peaks.
 */
export function trendBarHeightPercent(
  salesMinor: number,
  maxSalesMinor: number,
): number {
  if (salesMinor <= 0 || maxSalesMinor <= 0) {
    return 0;
  }
  return Math.max(8, (salesMinor / maxSalesMinor) * 100);
}

/** Short Cambodia calendar label from YYYY-MM-DD (e.g. "8 Dec"). */
export function formatInsightsTrendAxisLabel(dateKey: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey.trim());
  if (!match) {
    return dateKey;
  }
  const month = Number(match[2]);
  const day = Number(match[3]);
  const monthLabel = MONTHS[month - 1];
  if (!monthLabel || !Number.isFinite(day)) {
    return dateKey;
  }
  return `${day} ${monthLabel}`;
}

/**
 * Pick indexes to label so ~7 ticks appear (always include first + last).
 * Dense 30-day ranges stay readable without rotating every tick.
 */
export function pickTrendLabelIndexes(length: number, maxLabels = 7): number[] {
  if (length <= 0) {
    return [];
  }
  if (length <= maxLabels) {
    return Array.from({ length }, (_, index) => index);
  }
  const indexes = new Set<number>([0, length - 1]);
  const innerSlots = maxLabels - 2;
  for (let slot = 1; slot <= innerSlots; slot += 1) {
    const index = Math.round((slot * (length - 1)) / (innerSlots + 1));
    indexes.add(index);
  }
  return [...indexes].sort((a, b) => a - b);
}
