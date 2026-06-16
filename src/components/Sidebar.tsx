import { ChevronLeftIcon } from "lucide-react";
import { useState } from "react";
import { SIDEBAR_ITEMS } from "../lib/conts";
import { cn } from "../lib/utils";
import { Link } from "./Link";

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      aria-label="Sidebar"
      className={cn(
        "hidden md:block  bg-secondary rounded-md transition-all duration-300 max-h-fit",
        isCollapsed ? "w-14" : "w-52",
      )}
    >
      <button
        type="button"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        onClick={() => setIsCollapsed((prev) => !prev)}
        className={cn(
          "flex w-full border-b border-[#cdccda] py-2.5 px-3",
          isCollapsed ? "justify-center" : "justify-end",
        )}
      >
        <span className="rounded-lg p-1 hover:bg-gray-100/80">
          <ChevronLeftIcon
            className={cn(
              "size-4 text-[#2e3563] transition-transform duration-300",
              isCollapsed && "rotate-180",
            )}
            aria-hidden="true"
          />
        </span>
      </button>

      <nav aria-label="Main navigation">
        <ul className="m-0 list-none p-0">
          {SIDEBAR_ITEMS.map((item, index) => (
            <li key={item.label}>
              <Link
                href={item.href}
                title={isCollapsed ? item.label : undefined}
                aria-label={isCollapsed ? item.label : undefined}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[#2e3563] no-underline hover:bg-gray-100/80 border-b border-[#cdccda]",
                  index === SIDEBAR_ITEMS.length - 1 && "border-b-0",
                )}
              >
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  className="size-6 shrink-0"
                />

                <span
                  className={cn(
                    "overflow-hidden whitespace-nowrap transition-all",
                    isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100",
                  )}
                >
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
