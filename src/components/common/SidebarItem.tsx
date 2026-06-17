import { cn } from "@/lib/utils";
import { Link } from "@/components/common/Link";

export const SidebarItem = ({
  href,
  label,
  icon,
  isCollapsed,
  isLast,
}: {
  href: string;
  label: string;
  icon: string;
  isCollapsed: boolean;
  isLast: boolean;
}) => {
  return (
    <Link
      href={href}
      title={isCollapsed ? label : undefined}
      aria-label={isCollapsed ? label : undefined}
      className={cn(
        "flex items-center gap-2 px-3 py-2 text-sm font-semibold text-text-primary no-underline hover:bg-gray-100/80 border-b border-border-default",
        isLast && "border-b-0",
      )}
    >
      <img src={icon} alt="" aria-hidden="true" className="size-6 shrink-0" />

      <span
        className={cn(
          "overflow-hidden whitespace-nowrap transition-all",
          isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100",
        )}
      >
        {label}
      </span>
    </Link>
  );
};
