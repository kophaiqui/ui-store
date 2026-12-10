"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type Props = { href: string; label: string; /** Treat this path prefix as active instead of href. */ activePrefix?: string };

export function NavLink({ href, label, activePrefix }: Props) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname.startsWith(activePrefix ?? href);

  return (
    <Link
      href={href}
      className={cn(
        "rounded-md px-3 py-1.5 text-[0.9375rem] transition-colors",
        active
          ? "text-foreground font-medium"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {label}
    </Link>
  );
}
