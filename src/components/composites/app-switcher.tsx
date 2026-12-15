/**
 * AppSwitcher
 *
 * Compact tool navigation for a portal header: an "Apps" trigger that opens
 * a two-column grid of every tool, plus an "All apps" link back to the hub.
 * Scales to any catalog size (the grid scrolls internally past ~12 tools).
 * External tools open in a new tab and show an arrow.
 *
 * Router-agnostic: items carry an `href`. Pass `renderLink` to route
 * internal items through your router's Link.
 *
 * It holds no list of its own: pass the tools the signed-in user can open
 * (in the portal, the registry filtered by `/api/me/workspace`). An empty
 * list renders nothing; `loading` shows the trigger with skeleton rows
 * while that list is still on its way. `currentId` marks the tool the user
 * is in.
 *
 * Source: tlb-financial-tools `apps/web/src/shared/components/AppSwitcher.tsx`,
 * decoupled from the portal's tool registry and auth context.
 *
 * @example
 *   <AppSwitcher
 *     items={[{ id: "cashflow", name: "Cashflow", icon: Wallet, href: "/tools/cashflow" }]}
 *     allAppsHref="/"
 *     renderLink={(href, children) => <Link to={href}>{children}</Link>}
 *   />
 */
import type { ReactNode } from "react";
import { ArrowUpRight, LayoutGrid, type LucideIcon } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface AppSwitcherItem {
  id: string;
  name: string;
  icon: LucideIcon;
  href: string;
  /** Opens in a new tab with `rel="noopener noreferrer"`. */
  external?: boolean;
}

interface AppSwitcherProps {
  items: readonly AppSwitcherItem[];
  /** Footer link back to the hub. Omit to hide it. */
  allAppsHref?: string;
  /** Id of the tool the user is in now. Highlighted in the grid. */
  currentId?: string;
  /** The per-user list is still loading: show skeleton rows. */
  loading?: boolean;
  /** Renders an internal link, e.g. react-router's Link. Defaults to `<a>`. */
  renderLink?: (href: string, children: ReactNode) => ReactNode;
  className?: string;
}

function defaultLink(href: string, children: ReactNode) {
  return <a href={href}>{children}</a>;
}

function AppSwitcher({
  items,
  allAppsHref,
  currentId,
  loading = false,
  renderLink = defaultLink,
  className,
}: AppSwitcherProps) {
  if (!loading && items.length === 0) return null;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Open app switcher"
        className={cn(
          "flex h-8 items-center gap-1.5 rounded-md border border-transparent px-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground outline-none transition-colors",
          "hover:bg-bg-raised hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
          "data-[state=open]:border-primary data-[state=open]:bg-accent-wash data-[state=open]:text-primary",
          className,
        )}
      >
        <LayoutGrid className="size-4" aria-hidden="true" />
        <span className="hidden sm:inline">Apps</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 border-border bg-card p-1.5">
        <div className="grid max-h-96 grid-cols-2 gap-1 overflow-y-auto">
          {loading
            ? Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="flex items-center gap-2.5 p-2" aria-hidden="true">
                  <Skeleton className="size-7 rounded-sm" />
                  <Skeleton className="h-3 flex-1" />
                </div>
              ))
            : null}
          {loading ? <span className="sr-only">Loading apps</span> : null}
          {(loading ? [] : items).map((item) => {
            const Icon = item.icon;
            const isCurrent = item.id === currentId;
            const inner = (
              <>
                <span
                  className={cn(
                    "grid size-7 flex-none place-items-center rounded-sm border border-border bg-bg-raised text-primary",
                    isCurrent && "border-primary bg-accent-wash",
                  )}
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 truncate text-xs font-medium">
                  {item.name}
                  {isCurrent ? <span className="sr-only"> (current)</span> : null}
                </span>
                {item.external ? (
                  <ArrowUpRight className="size-3 flex-none text-muted-foreground" aria-label="Opens in a new tab" />
                ) : null}
              </>
            );
            return (
              <DropdownMenuItem
                key={item.id}
                asChild
                className={cn("cursor-pointer gap-2.5 p-2", isCurrent && "bg-accent-wash")}
              >
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {inner}
                  </a>
                ) : (
                  renderLink(item.href, inner)
                )}
              </DropdownMenuItem>
            );
          })}
        </div>
        {allAppsHref ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              asChild
              className="cursor-pointer justify-center font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground"
            >
              {renderLink(allAppsHref, "All apps")}
            </DropdownMenuItem>
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { AppSwitcher };
export type { AppSwitcherItem, AppSwitcherProps };
