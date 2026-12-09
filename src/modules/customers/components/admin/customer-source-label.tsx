import {
  CUSTOMER_SOURCE_UNTRACKED_TOOLTIP,
  isUntrackedCustomerSourceLabel,
} from "@/modules/customers/source";
import { cn } from "@/ui/lib/utils";

type CustomerSourceLabelProps = {
  label: string;
  className?: string;
  /** Optional fixed prefix such as "Source: ". */
  prefix?: string;
};

/**
 * Presentation helper for admin source strings.
 * Adds a tooltip only for Direct / Untracked (no recorded acquisition param).
 */
export function CustomerSourceLabel({
  label,
  className,
  prefix,
}: CustomerSourceLabelProps) {
  const untracked = isUntrackedCustomerSourceLabel(label);
  return (
    <span
      className={cn(
        untracked && "cursor-help underline decoration-dotted underline-offset-2",
        className,
      )}
      title={untracked ? CUSTOMER_SOURCE_UNTRACKED_TOOLTIP : label}
    >
      {prefix}
      {label}
    </span>
  );
}
