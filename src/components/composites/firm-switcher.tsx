/**
 * FirmSwitcher
 *
 * The portal header's firm picker. It holds no list of its own: pass the
 * firms the signed-in user can see (in the portal, `visibleEntities` from
 * `/api/me/workspace`).
 *
 * - Two or more firms: a compact Select with an "All entities" entry
 *   (`allowAll`, on by default). Choosing it calls `onChange(undefined)`.
 * - One firm or none: renders nothing. The server pins the user to that firm
 *   and the header tint already carries it.
 *
 * Each firm's dot is its `--firm-<key>-accent` token from the token file,
 * falling back to `--accent` for an unmapped key. Keys are checked against
 * `[a-z0-9-]` so arbitrary input cannot inject CSS. The token is passed as
 * a CSS variable (the dynamic-value exception in AGENTS.md rule 7), never
 * as a hex value.
 *
 * Picking a firm only reports the key. The app retints the page itself:
 * `applyFirmTheme(firmThemeByKey(key), isDark)` from `@/lib/firm-themes`.
 *
 * Source: tlb-financial-tools `packages/auth/src/EntitySelect.tsx`,
 * decoupled from `@tlb/auth` and built on the shadcn Select.
 *
 * @example
 *   <FirmSwitcher
 *     firms={[{ key: "tlb", name: "TLB" }, { key: "echelon", name: "Echelon" }]}
 *     value={activeFirm}
 *     onChange={setActiveFirm}
 *   />
 */
import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/** Radix Select values must be non-empty, so "all" gets a sentinel. */
const ALL_FIRMS = "__all__";

interface FirmSwitcherItem {
  /** Entity key, matching a `--firm-<key>-*` token set (for example `vescape-labs`). */
  key: string;
  name: string;
}

interface FirmSwitcherProps {
  firms: readonly FirmSwitcherItem[];
  /** Active firm key, or undefined for the all-firms view. */
  value: string | undefined;
  onChange: (firmKey: string | undefined) => void;
  /** Show the "All entities" entry. On by default, as in the portal. */
  allowAll?: boolean;
  allLabel?: string;
  /** Accessible name for the control. */
  label?: string;
  className?: string;
}

/** CSS variable for a firm's dot colour. Unsafe or missing keys use the accent. */
function dotStyle(key: string | undefined): CSSProperties {
  const color =
    key && /^[a-z0-9-]+$/.test(key)
      ? `var(--firm-${key}-accent, var(--accent))`
      : "var(--accent)";
  return { "--firm-dot": color } as CSSProperties;
}

function FirmDot({ firmKey }: { firmKey: string | undefined }) {
  return (
    <span
      aria-hidden="true"
      style={dotStyle(firmKey)}
      className="size-2 flex-none rounded-full bg-(--firm-dot)"
    />
  );
}

function FirmSwitcher({
  firms,
  value,
  onChange,
  allowAll = true,
  allLabel = "All entities",
  label = "Active firm",
  className,
}: FirmSwitcherProps) {
  if (firms.length <= 1) return null;

  const active = firms.find((f) => f.key === value);
  const selected = active ? active.key : allowAll ? ALL_FIRMS : undefined;

  return (
    <Select
      value={selected}
      onValueChange={(next) => onChange(next === ALL_FIRMS ? undefined : next)}
    >
      <SelectTrigger
        size="sm"
        aria-label={label}
        data-slot="firm-switcher"
        className={cn("min-w-44 text-xs", className)}
      >
        <SelectValue placeholder={allLabel} />
      </SelectTrigger>
      <SelectContent align="end" position="popper">
        {allowAll ? (
          <SelectItem value={ALL_FIRMS} className="text-xs">
            <FirmDot firmKey={undefined} />
            {allLabel}
          </SelectItem>
        ) : null}
        {firms.map((firm) => (
          <SelectItem key={firm.key} value={firm.key} className="text-xs">
            <FirmDot firmKey={firm.key} />
            {firm.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export { FirmSwitcher };
export type { FirmSwitcherItem, FirmSwitcherProps };
