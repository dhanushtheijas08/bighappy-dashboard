import { useEffect, useRef, useState, type ReactNode } from "react";
import { ListFilterIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type FilterChipProps = {
  label: string;
  content: string;
  icon?: ReactNode;
  className?: string;
};

export const FilterChip = ({
  label,
  content,
  icon = <ListFilterIcon className="size-3.5" strokeWidth={2.5} />,
  className,
}: FilterChipProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-md bg-surface-soft px-2.5 py-1 text-xs font-semibold text-text-primary hover:opacity-90",
          className,
        )}
      >
        {label}
        {icon}
      </button>

      {isOpen && (
        <div className="absolute left-2 top-full z-50 mt-1 min-w-[140px] rounded-lg border border-border-soft bg-white px-4 py-1.5 shadow-md">
          <p className="text-sm text-text-muted">{content}</p>
        </div>
      )}
    </div>
  );
};
