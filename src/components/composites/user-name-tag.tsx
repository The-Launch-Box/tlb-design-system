/**
 * UserNameTag
 *
 * The portal header's account menu: the user's name (from `lg` up) and an
 * initials avatar, opening a menu with the email and Sign Out.
 *
 * The avatar matches the portal: a gradient from the firm accent to 65%
 * accent mixed with black, initials in the accent's label colour. It
 * follows `applyFirmTheme()`, so it retints with the firm.
 *
 * Extra entries (Profile, Admin, Exit member view) go in `children`,
 * rendered between the email and Sign Out. Use DropdownMenuItem for them.
 *
 * Source: tlb-financial-tools `apps/web/src/shared/components/AppShell.tsx`
 * (the account DropdownMenu), decoupled from `@tlb/auth`.
 *
 * @example
 *   <UserNameTag
 *     name={account.name}
 *     email={account.username}
 *     onSignOut={() => instance.logoutRedirect()}
 *   />
 */
import type { ReactNode } from "react";
import { LogOut } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface UserNameTagProps {
  name: string;
  email?: string;
  onSignOut?: () => void;
  signOutLabel?: string;
  /** Extra DropdownMenuItem entries shown above Sign Out. */
  children?: ReactNode;
  className?: string;
}

/** Two-letter initials: first and last word, or the first two letters of one word. */
function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0];
  const last = parts[parts.length - 1];
  if (!first || !last) return "?";
  if (parts.length === 1) return first.slice(0, 2).toUpperCase();
  return (first.charAt(0) + last.charAt(0)).toUpperCase();
}

function UserNameTag({
  name,
  email,
  onSignOut,
  signOutLabel = "Sign Out",
  children,
  className,
}: UserNameTagProps) {
  const displayName = name.trim() || email || "";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={displayName ? `Account menu for ${displayName}` : "Account menu"}
        data-slot="user-name-tag"
        className={cn(
          "flex items-center gap-2.5 rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
          className
        )}
      >
        <span className="hidden max-w-40 truncate text-xs text-muted-foreground lg:inline">
          {displayName}
        </span>
        <span
          aria-hidden="true"
          className="grid size-8 place-items-center rounded-full bg-linear-135 from-primary to-[color-mix(in_srgb,var(--accent)_65%,var(--color-tlb-black))] text-xs font-bold text-primary-foreground"
        >
          {initials(displayName)}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-56 border-border bg-card">
        <DropdownMenuLabel className="flex flex-col gap-0.5">
          <span className="truncate text-xs font-semibold text-foreground">{displayName}</span>
          {email && email !== displayName ? (
            <span className="truncate text-xs font-normal text-muted-foreground">{email}</span>
          ) : null}
        </DropdownMenuLabel>
        {children ? (
          <>
            <DropdownMenuSeparator />
            {children}
          </>
        ) : null}
        {onSignOut ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" className="cursor-pointer text-xs" onSelect={onSignOut}>
              <LogOut className="size-3.5" aria-hidden="true" />
              {signOutLabel}
            </DropdownMenuItem>
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { UserNameTag };
export type { UserNameTagProps };
