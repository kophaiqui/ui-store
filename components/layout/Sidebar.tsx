"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useWorld } from "@/components/shared/WorldProvider";

export type SidebarVariant = { label: string; href: string };

export type SidebarItem = {
  label: string;
  href: string;
  new?: boolean;
  variants?: SidebarVariant[];
};

export type SidebarSection = {
  title: string;
  items: SidebarItem[];
};

type IconProps = { className?: string };

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className={cn("shrink-0 transition-transform duration-200", open && "rotate-180")}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function GridIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function ButtonIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="7" width="20" height="10" rx="3" />
      <line x1="8" y1="12" x2="16" y2="12" strokeWidth="1.5" />
    </svg>
  );
}

function CheckboxIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
      <polyline points="7.5 12 10.5 15 16.5 9" />
    </svg>
  );
}

function InputIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <line x1="6" y1="12" x2="12" y2="12" strokeWidth="1.5" />
      <line x1="12" y1="9" x2="12" y2="15" strokeWidth="1.5" />
    </svg>
  );
}

function RadioGroupIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SelectIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <polyline points="8 11 12 15 16 11" strokeWidth="1.8" />
    </svg>
  );
}

function SliderIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <line x1="2" y1="12" x2="22" y2="12" />
      <circle cx="15" cy="12" r="3.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SwitchIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="7" width="20" height="10" rx="5" />
      <circle cx="16" cy="12" r="3.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function AvatarIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="9.5" r="2.8" />
      <path d="M6.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
    </svg>
  );
}

function SeparatorIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <line x1="2" y1="12" x2="22" y2="12" />
      <line x1="2" y1="7" x2="22" y2="7" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="2 2" />
      <line x1="2" y1="17" x2="22" y2="17" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="2 2" />
    </svg>
  );
}

function TabsIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="10" width="20" height="12" rx="1.5" />
      <rect x="2" y="6" width="7" height="5" rx="1.5 1.5 0 0" />
      <rect x="10" y="6" width="7" height="5" rx="1.5 1.5 0 0" />
    </svg>
  );
}

function ProgressIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="9" width="20" height="6" rx="3" />
      <rect x="2" y="9" width="13" height="6" rx="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

function AccordionIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="3" width="20" height="5" rx="1.5" />
      <rect x="2" y="10" width="20" height="5" rx="1.5" />
      <polyline points="8 18 12 22 16 18" strokeWidth="1.8" />
      <rect x="2" y="17" width="20" height="4" rx="1.5" />
    </svg>
  );
}

function CardIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="7" y1="14" x2="17" y2="14" strokeWidth="1.5" />
    </svg>
  );
}

function BadgeIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="4" y="8" width="16" height="8" rx="4" />
      <circle cx="9" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ChipIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="7" width="20" height="10" rx="5" />
      <line x1="16" y1="10.5" x2="18" y2="13.5" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="18" y1="10.5" x2="16" y2="13.5" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function AlertIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <path d="M12 4L21.5 20H2.5L12 4z" strokeLinejoin="round" />
      <line x1="12" y1="10" x2="12" y2="14" strokeLinecap="round" />
      <circle cx="12" cy="17" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ToastIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="3" y="7" width="18" height="11" rx="2" />
      <circle cx="7.5" cy="12.5" r="1.5" fill="currentColor" stroke="none" />
      <line x1="10.5" y1="11" x2="17" y2="11" strokeWidth="1.5" />
      <line x1="10.5" y1="14" x2="15" y2="14" strokeWidth="1.5" />
    </svg>
  );
}

function DropdownMenuIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="3" y="3" width="18" height="6" rx="1.5" />
      <polyline points="8 9 12 13 16 9" strokeWidth="1.8" />
      <rect x="3" y="13" width="18" height="8" rx="1.5" />
      <line x1="7" y1="17" x2="17" y2="17" strokeWidth="1.5" />
    </svg>
  );
}

function TooltipIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <path d="M5 3h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
    </svg>
  );
}

function DialogIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="3" x2="9" y2="9" />
    </svg>
  );
}

function PopoverIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="5" y="7" width="14" height="11" rx="2" />
      <path d="M9 7 L12 3 L15 7" />
    </svg>
  );
}

function TextareaIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <line x1="6" y1="8" x2="18" y2="8" strokeWidth="1.5" />
      <line x1="6" y1="12" x2="18" y2="12" strokeWidth="1.5" />
      <line x1="6" y1="16" x2="13" y2="16" strokeWidth="1.5" />
    </svg>
  );
}

function RadioIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ComboboxIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="6" y1="12" x2="12" y2="12" strokeWidth="1.5" />
      <polyline points="15 9 18 12 15 15" strokeWidth="1.8" />
    </svg>
  );
}

function DatePickerIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <line x1="8" y1="3" x2="8" y2="7" />
      <line x1="16" y1="3" x2="16" y2="7" />
      <circle cx="12" cy="15" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FieldIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="8" width="20" height="10" rx="2" />
      <line x1="2" y1="5" x2="10" y2="5" strokeWidth="1.5" />
      <line x1="6" y1="13" x2="10" y2="13" strokeWidth="1.5" />
      <line x1="10" y1="11" x2="10" y2="15" strokeWidth="1.5" />
    </svg>
  );
}

function TableIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <line x1="2" y1="9" x2="22" y2="9" />
      <line x1="2" y1="15" x2="22" y2="15" />
      <line x1="9" y1="9" x2="9" y2="21" />
    </svg>
  );
}

function DataTableIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <line x1="2" y1="9" x2="22" y2="9" />
      <line x1="2" y1="15" x2="22" y2="15" />
      <line x1="8" y1="9" x2="8" y2="21" />
      <line x1="15" y1="9" x2="15" y2="21" />
    </svg>
  );
}


function EmptyIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="2" strokeDasharray="3 2" />
      <line x1="9" y1="12" x2="15" y2="12" strokeWidth="1.5" />
    </svg>
  );
}

function AlertDialogIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="12" y1="13" x2="12" y2="16" strokeLinecap="round" />
      <circle cx="12" cy="12.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SonnerIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="3" y="13" width="18" height="8" rx="2" />
      <circle cx="7.5" cy="17" r="1.5" fill="currentColor" stroke="none" />
      <line x1="10.5" y1="15.5" x2="17" y2="15.5" strokeWidth="1.5" />
      <line x1="10.5" y1="18.5" x2="15" y2="18.5" strokeWidth="1.5" />
      <line x1="12" y1="4" x2="12" y2="9" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="8" y1="5.5" x2="10" y2="7.5" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="5.5" x2="14" y2="7.5" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SpinnerIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <circle cx="12" cy="12" r="9" strokeOpacity="0.25" />
      <path d="M12 3a9 9 0 0 1 9 9" strokeLinecap="round" />
    </svg>
  );
}

function DrawerIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="3" width="22" height="18" rx="2" />
      <line x1="15" y1="3" x2="15" y2="21" />
    </svg>
  );
}

function SheetIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="3" width="22" height="18" rx="2" />
      <line x1="17" y1="3" x2="17" y2="21" />
      <line x1="20" y1="8" x2="20" y2="16" strokeOpacity="0.4" />
    </svg>
  );
}

function SidebarNavIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <line x1="9" y1="3" x2="9" y2="21" />
      <line x1="12" y1="8" x2="20" y2="8" strokeWidth="1.5" strokeOpacity="0.5" />
      <line x1="12" y1="12" x2="20" y2="12" strokeWidth="1.5" strokeOpacity="0.5" />
    </svg>
  );
}

function BreadcrumbIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <line x1="2" y1="12" x2="22" y2="12" strokeWidth="1.5" />
      <circle cx="5" cy="12" r="2" fill="currentColor" stroke="none" />
      <polyline points="11 9 14 12 11 15" strokeWidth="1.8" />
      <circle cx="18" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CommandIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="7" y1="9" x2="7" y2="21" strokeWidth="1.5" strokeOpacity="0.5" />
      <line x1="7" y1="14" x2="17" y2="14" strokeWidth="1.5" />
    </svg>
  );
}

function PaginationIcon({ className }: IconProps) {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className={className}>
      <rect x="2" y="8" width="4" height="8" rx="1" />
      <rect x="8" y="8" width="4" height="8" rx="1" fill="currentColor" stroke="none" />
      <rect x="14" y="8" width="4" height="8" rx="1" />
      <rect x="20" y="8" width="3" height="8" rx="1" />
    </svg>
  );
}

const SLUG_ICONS: Record<string, (props: IconProps) => React.ReactElement> = {
  button: ButtonIcon,
  checkbox: CheckboxIcon,
  input: InputIcon,
  "radio-group": RadioGroupIcon,
  select: SelectIcon,
  slider: SliderIcon,
  switch: SwitchIcon,
  avatar: AvatarIcon,
  separator: SeparatorIcon,
  tabs: TabsIcon,
  progress: ProgressIcon,
  accordion: AccordionIcon,
  card: CardIcon,
  badge: BadgeIcon,
  chip: ChipIcon,
  tooltip: TooltipIcon,
  dialog: DialogIcon,
  popover: PopoverIcon,
  alert: AlertIcon,
  toast: ToastIcon,
  "dropdown-menu": DropdownMenuIcon,
  textarea: TextareaIcon,
  radio: RadioIcon,
  combobox: ComboboxIcon,
  "date-picker": DatePickerIcon,
  field: FieldIcon,
  table: TableIcon,
  "data-table": DataTableIcon,

  empty: EmptyIcon,
  "alert-dialog": AlertDialogIcon,
  sonner: SonnerIcon,
  spinner: SpinnerIcon,
  drawer: DrawerIcon,
  sheet: SheetIcon,
  sidebar: SidebarNavIcon,
  breadcrumb: BreadcrumbIcon,
  command: CommandIcon,
  pagination: PaginationIcon,
};

function getSlug(href: string) {
  return href.split("/").pop() ?? "";
}

function ComponentItem({ item, pathname, world }: { item: SidebarItem; pathname: string; world: string }) {
  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
  const Icon = SLUG_ICONS[getSlug(item.href)];

  return (
    <li>
      <Link
        // The world is chosen in the header, so each item goes straight to it.
        href={`${item.href}/${world}`}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "group relative flex w-full items-center justify-between rounded-md px-2 py-1.5 text-[0.875rem] font-medium transition-all duration-150",
          isActive
            ? "bg-brand/[0.08] font-medium text-foreground before:absolute before:inset-y-1 before:left-0 before:w-[2px] before:rounded-full before:bg-brand"
            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
        )}
      >
        <span className="flex items-center gap-2">
          {Icon && (
            <Icon
              className={cn(
                "shrink-0 transition-colors",
                isActive ? "text-brand-text" : "text-muted-foreground/50 group-hover:text-muted-foreground"
              )}
            />
          )}
          {item.label}
        </span>
        {item.new && <span className="rounded-full bg-brand/15 px-1.5 py-px text-[0.625rem] font-semibold text-brand-text">new</span>}
      </Link>
    </li>
  );
}

function Category({
  section,
  pathname,
  world,
  open,
  forceOpen,
  onToggle,
}: {
  section: SidebarSection;
  pathname: string;
  world: string;
  open: boolean;
  forceOpen: boolean;
  onToggle: () => void;
}) {
  const shown = open || forceOpen;
  return (
    <div className="mb-2">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={shown}
        className="flex w-full items-center justify-between rounded-md px-2 py-1 text-[0.6875rem] font-semibold uppercase tracking-widest text-muted-foreground/60 transition-colors hover:text-foreground"
      >
        <span className="flex items-center gap-1.5">
          <Chevron open={shown} />
          {section.title}
        </span>
        <span className="rounded-full bg-muted px-1.5 py-px text-[0.625rem] font-medium tabular-nums text-muted-foreground">
          {section.items.length}
        </span>
      </button>
      {shown && (
        <ul className="mt-0.5 space-y-0.5">
          {section.items.map((item) => (
            <ComponentItem key={item.href} item={item} pathname={pathname} world={world} />
          ))}
        </ul>
      )}
    </div>
  );
}

type Props = { sections: SidebarSection[] };

export function Sidebar({ sections }: Props) {
  const pathname = usePathname();
  const { world } = useWorld();
  const isOverview = pathname === "/components";
  const [query, setQuery] = useState("");

  const isActiveItem = (i: SidebarItem) => pathname === i.href || pathname.startsWith(i.href + "/");
  // Only the group being viewed is open. On the overview page nothing is current, so all are.
  const [openTitles, setOpenTitles] = useState<Set<string>>(() => {
    const current = sections.filter((s) => s.items.some(isActiveItem)).map((s) => s.title);
    return new Set(current.length ? current : sections.map((s) => s.title));
  });

  const toggle = (title: string) =>
    setOpenTitles((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });

  const q = query.trim().toLowerCase();
  const visible = sections
    .map((s) => ({ ...s, items: q ? s.items.filter((i) => i.label.toLowerCase().includes(q)) : s.items }))
    .filter((s) => s.items.length > 0);

  return (
    <nav className="px-3 pb-10 pt-2" aria-label="Components">
      <Link
        href="/components"
        className={cn(
          "relative mb-3 flex items-center gap-2 rounded-md px-2 py-2 text-[0.875rem] font-medium transition-all duration-150",
          isOverview
            ? "bg-brand/[0.08] text-foreground before:absolute before:inset-y-1.5 before:left-0 before:w-[2px] before:rounded-full before:bg-brand"
            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
        )}
      >
        <GridIcon className={cn(isOverview ? "text-brand-text" : "text-muted-foreground/50")} />
        Overview
      </Link>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter components"
        aria-label="Filter components"
        className="mb-4 w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-ring"
      />

      {visible.map((section) => (
        <Category
          key={section.title}
          section={section}
          pathname={pathname}
          world={world}
          open={openTitles.has(section.title)}
          forceOpen={!!q}
          onToggle={() => toggle(section.title)}
        />
      ))}
      {q && visible.length === 0 && <p className="px-2 text-sm text-muted-foreground">No component matches &ldquo;{query}&rdquo;.</p>}
    </nav>
  );
}
