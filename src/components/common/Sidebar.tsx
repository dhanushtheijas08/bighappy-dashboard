import { ChevronLeftIcon } from "lucide-react";
import { useState } from "react";
import { SIDEBAR_ITEMS } from "@/lib/conts";
import { cn } from "@/lib/utils";
import { SidebarItem } from "@/components/common/SidebarItem";

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      aria-label="Sidebar"
      className={cn(
        "hidden lg:block  bg-secondary rounded-md transition-all duration-300 max-h-fit",
        isCollapsed ? "w-14" : "w-52",
      )}
    >
      <button
        type="button"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        onClick={() => setIsCollapsed((prev) => !prev)}
        className={cn(
          "flex w-full border-b border-border-default py-2.5 px-3",
          isCollapsed ? "justify-center" : "justify-end",
        )}
      >
        <span className="rounded-lg p-1 hover:bg-gray-100/80">
          <ChevronLeftIcon
            className={cn(
              "size-4 text-text-primary transition-transform duration-300",
              isCollapsed && "rotate-180",
            )}
            aria-hidden="true"
          />
        </span>
      </button>

      <nav aria-label="Main navigation">
        <ul className="m-0 list-none p-0">
          {SIDEBAR_ITEMS.map((item, index) => (
            <SidebarItem
              {...item}
              key={item.label}
              isCollapsed={isCollapsed}
              isLast={index === SIDEBAR_ITEMS.length - 1}
            />
          ))}
        </ul>
      </nav>
    </aside>
  );
};
