import {
  ChevronDownIcon,
  ChevronUpIcon,
  MoreVerticalIcon,
  PencilIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DEAL_STATUS_OPTIONS, STATUS_OPTIONS } from "@/lib/conts";
import { cn } from "@/lib/utils";

type DealsActionsProps = {
  isExpanded: boolean;
  onToggleExpanded: () => void;
};

export const DealsActions = ({
  isExpanded,
  onToggleExpanded,
}: DealsActionsProps) => {
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [dealStatus, setDealStatus] = useState<string>("live");
  const [status, setStatus] = useState<string>("100");
  const selectedDealStatusOption =
    DEAL_STATUS_OPTIONS.find((option) => option.value === dealStatus) ??
    DEAL_STATUS_OPTIONS[0];

  useEffect(() => {
    if (!isMoreMenuOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        moreMenuRef.current &&
        !moreMenuRef.current.contains(event.target as Node)
      ) {
        setIsMoreMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isMoreMenuOpen]);

  return (
    <>
      <div className="flex w-full flex-col gap-3 md:hidden">
        <div className="flex items-center justify-between gap-2">
          <div className="relative min-w-0 flex-1">
            <select
              value={dealStatus}
              onChange={(event) => setDealStatus(event.target.value)}
              aria-label="Deal status"
              className={cn(
                "h-9 w-full appearance-none rounded pl-2.5 pr-8 text-sm font-semibold",
                selectedDealStatusOption.selectClassName,
              )}
            >
              {DEAL_STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <ChevronDownIcon
              className={cn(
                "pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2",
                selectedDealStatusOption.iconClassName,
              )}
            />
          </div>

          <div className="relative shrink-0" ref={moreMenuRef}>
            <button
              type="button"
              onClick={() => setIsMoreMenuOpen((open) => !open)}
              className="flex h-9 w-9 items-center justify-center rounded text-text-primary hover:bg-gray-100"
              aria-label="More actions"
              aria-expanded={isMoreMenuOpen}
            >
              <MoreVerticalIcon className="size-5" />
            </button>

            {isMoreMenuOpen && (
              <div className="absolute right-0 top-full z-50 mt-1 min-w-[180px] overflow-hidden rounded-md border border-border-default bg-white py-1 shadow-lg">
                <button
                  type="button"
                  onClick={() => setIsMoreMenuOpen(false)}
                  className="flex w-full px-4 py-2.5 text-left text-sm font-semibold text-text-secondary hover:bg-surface-hover"
                >
                  Sync to OMS
                </button>

                <button
                  type="button"
                  onClick={() => setIsMoreMenuOpen(false)}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-semibold text-warning hover:bg-surface-hover"
                >
                  <PencilIcon className="size-4 shrink-0" />
                  Peach Pod
                </button>
              </div>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="deal-completion-status-mobile"
            className="mb-1 block text-sm font-semibold text-text-primary"
          >
            Status
          </label>

          <div className="relative">
            <select
              id="deal-completion-status-mobile"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="h-10 w-full appearance-none rounded border border-border-default bg-white py-2 pl-3 pr-8 text-sm font-medium text-text-primary"
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-text-primary" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded bg-text-primary px-3 text-sm font-semibold text-white transition-colors hover:bg-brand"
          >
            <PencilIcon className="size-4 shrink-0" />
            Edit
          </button>

          <button
            type="button"
            onClick={onToggleExpanded}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded text-neutral hover:bg-gray-100"
            aria-label={
              isExpanded ? "Collapse deal details" : "Expand deal details"
            }
          >
            <ChevronUpIcon
              className={cn(
                "size-5 transition-transform duration-300",
                !isExpanded && "rotate-180",
              )}
            />
          </button>
        </div>
      </div>

      <div className="hidden flex-wrap items-center gap-2 md:flex">
        <div className="relative min-w-[120px]">
          <select
            value={dealStatus}
            onChange={(event) => setDealStatus(event.target.value)}
            aria-label="Deal status"
            className={cn(
              "w-full appearance-none rounded py-1.5 pl-2.5 pr-8 text-sm font-semibold",
              selectedDealStatusOption.selectClassName,
            )}
          >
            {DEAL_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <ChevronDownIcon
            className={cn(
              "pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2",
              selectedDealStatusOption.iconClassName,
            )}
          />
        </div>

        <button
          type="button"
          className="rounded bg-neutral px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-neutral"
        >
          Sync to OMS
        </button>

        <button
          type="button"
          className="flex items-center gap-1.5 rounded border border-warning bg-warning-bg px-2.5 py-1.5 text-sm font-semibold text-warning"
        >
          <PencilIcon className="size-4" />
          Peach Pod
        </button>

        <div className="relative min-w-[140px]">
          <label
            htmlFor="deal-completion-status"
            className="absolute -top-2 left-2 bg-secondary px-1 text-xs font-semibold text-text-primary"
          >
            Status
          </label>

          <select
            id="deal-completion-status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="w-full appearance-none rounded border border-border-default bg-secondary py-2 pl-3 pr-8 text-sm font-medium text-text-primary"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-text-primary" />
        </div>

        <button
          type="button"
          className="flex items-center gap-1.5 rounded bg-text-primary px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand"
        >
          <PencilIcon className="size-4" />
          Edit
        </button>

        <button
          type="button"
          onClick={onToggleExpanded}
          className="rounded p-1 text-neutral hover:bg-gray-100"
          aria-label={
            isExpanded ? "Collapse deal details" : "Expand deal details"
          }
        >
          <ChevronUpIcon
            className={cn(
              "size-5 transition-transform duration-300",
              !isExpanded && "rotate-180",
            )}
          />
        </button>
      </div>
    </>
  );
};
