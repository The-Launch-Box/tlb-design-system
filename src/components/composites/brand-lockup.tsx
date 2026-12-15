/**
 * BrandLockup
 *
 * The official "Accelerated by The Launch Box" lockup the portal header
 * shows: black lettering on the light canvas, white on dark. Both images
 * are rendered and the `.dark` class on `<html>` (set by next-themes and
 * the pre-paint script) decides which one is visible, so there is no flash
 * of the wrong mark on first paint.
 *
 * Source: tlb-financial-tools `apps/web/src/shared/components/AppShell.tsx`
 * (the header `<img>`, commit 95bc45a) and its `public/tlb-accelerated-*.webp`
 * files. The files are 2000x165 so the mark stays sharp at 2x.
 *
 * Assets: copy `public/brand/tlb/tlb-accelerated-light.webp` and
 * `tlb-accelerated-dark.webp` into the consumer app's `public/brand/tlb/`.
 * Default paths resolve against Vite's `BASE_URL`, so the lockup works at
 * the domain root and from a subpath. Pass `lightSrc` / `darkSrc` to
 * override.
 *
 * @example
 *   <BrandLockup />            // 22px, the portal header size
 *   <BrandLockup size="lg" />
 */
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const DEFAULT_LIGHT_SRC = `${import.meta.env.BASE_URL}brand/tlb/tlb-accelerated-light.webp`;
const DEFAULT_DARK_SRC = `${import.meta.env.BASE_URL}brand/tlb/tlb-accelerated-dark.webp`;

const lockupVariants = cva("w-auto max-w-full object-contain object-left", {
  variants: {
    size: {
      sm: "h-4",
      md: "h-[22px]",
      lg: "h-8",
    },
  },
  defaultVariants: { size: "md" },
});

interface BrandLockupProps extends VariantProps<typeof lockupVariants> {
  lightSrc?: string;
  darkSrc?: string;
  alt?: string;
  className?: string;
}

function BrandLockup({
  size,
  lightSrc = DEFAULT_LIGHT_SRC,
  darkSrc = DEFAULT_DARK_SRC,
  alt = "Accelerated by The Launch Box",
  className,
}: BrandLockupProps) {
  return (
    <span data-slot="brand-lockup" className={cn("inline-flex min-w-0 items-center", className)}>
      <img
        src={lightSrc}
        alt={alt}
        width={2000}
        height={165}
        className={cn(lockupVariants({ size }), "block [.dark_&]:hidden")}
      />
      <img
        src={darkSrc}
        alt={alt}
        width={2000}
        height={165}
        className={cn(lockupVariants({ size }), "hidden [.dark_&]:block")}
      />
    </span>
  );
}

export { BrandLockup };
export type { BrandLockupProps };
