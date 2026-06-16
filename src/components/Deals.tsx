// import { ChevronDownIcon, ChevronUpIcon, PencilIcon } from "lucide-react";
// import { useState } from "react";
// import { cn } from "../lib/utils";

// const DEAL_DETAILS = [
//   { label: "Boostr Deal ID", value: "1999227", isLink: true },
//   { label: "Advertiser", value: "Crexont" },
//   { label: "Agency", value: "Good Apple" },
//   { label: "Deal Dates", value: "01/01/2026-03/31/2026" },
//   { label: "Deal Budget", value: "$26,250" },
//   { label: "IO Dates", value: "01/01/2026-06/30/2026" },
//   { label: "IO Budget", value: "$52,250" },
//   { label: "Type", value: "Managed Service" },
//   { label: "DSP", value: "" },
// ] as const;

// const DEAL_STATUS_OPTIONS = [
//   { value: "live", label: "Live" },
//   { value: "draft", label: "Draft" },
//   { value: "paused", label: "Paused" },
//   { value: "completed", label: "Completed" },
// ] as const;

// const STATUS_OPTIONS = [
//   { value: "100", label: "100% ..." },
//   { value: "75", label: "75% ..." },
//   { value: "50", label: "50% ..." },
//   { value: "25", label: "25% ..." },
//   { value: "0", label: "0% ..." },
// ] as const;

// export const Deals = () => {
//   const [isExpanded, setIsExpanded] = useState(true);
//   const [dealStatus, setDealStatus] =
//     useState<(typeof DEAL_STATUS_OPTIONS)[number]["value"]>("live");
//   const [status, setStatus] =
//     useState<(typeof STATUS_OPTIONS)[number]["value"]>("100");

//   return (
//     <div className="bg-secondary rounded-md border border-[#cdccda] shadow-sm">
//       <div className="flex items-start justify-between gap-4 px-5 py-4">
//         <div className="min-w-0">
//           <h2 className="text-2xl font-bold text-[#2e3563] leading-tight">
//             Crexont_Good Apple_Crexont 2026
//           </h2>
//           <p className="text-xl font-bold text-[#2e3563] mt-0.5">
//             DTC_01/01/2026-03/31/2026
//           </p>
//         </div>

//         <div className="flex items-center gap-2 shrink-0">
//           <div className="relative">
//             <select
//               value={dealStatus}
//               onChange={(event) =>
//                 setDealStatus(
//                   event.target
//                     .value as (typeof DEAL_STATUS_OPTIONS)[number]["value"],
//                 )
//               }
//               aria-label="Deal status"
//               className="appearance-none rounded py-1.5 pl-2.5 pr-8 text-sm font-semibold text-[#1b7a3e] bg-[#e6f4ea] hover:bg-[#d9efe0] transition-colors cursor-pointer"
//             >
//               {DEAL_STATUS_OPTIONS.map((option) => (
//                 <option key={option.value} value={option.value}>
//                   {option.label}
//                 </option>
//               ))}
//             </select>
//             <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-[#1b7a3e]" />
//           </div>

//           <button
//             type="button"
//             className="rounded px-3 py-2 text-sm font-semibold text-white bg-[#9e9e9e] hover:bg-[#8f8f8f] transition-colors"
//           >
//             Sync to OMS
//           </button>

//           <button
//             type="button"
//             className="flex items-center gap-1.5 rounded border border-[#e67e22] bg-[#f8e4d1] px-2.5 py-1.5 text-sm font-semibold text-[#e67e22] hover:bg-[#fff3e6] transition-colors"
//           >
//             <PencilIcon className="size-4" />
//             Peach Pod
//           </button>

//           <div className="relative">
//             <label
//               htmlFor="deal-completion-status"
//               className="absolute -top-2 left-2.5 bg-secondary px-1 text-xs font-semibold text-[#2e3563]"
//             >
//               Status
//             </label>
//             <select
//               id="deal-completion-status"
//               value={status}
//               onChange={(event) =>
//                 setStatus(
//                   event.target
//                     .value as (typeof STATUS_OPTIONS)[number]["value"],
//                 )
//               }
//               className="appearance-none min-w-[120px] rounded border border-[#cdccda] bg-secondary py-2 pl-3 pr-8 text-sm font-medium text-[#2e3563] cursor-pointer"
//             >
//               {STATUS_OPTIONS.map((option) => (
//                 <option key={option.value} value={option.value}>
//                   {option.label}
//                 </option>
//               ))}
//             </select>
//             <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-[#2e3563]" />
//           </div>

//           <button
//             type="button"
//             className="flex items-center gap-1.5 rounded bg-[#2e3563] px-3 py-2 text-sm font-semibold text-white hover:bg-[#252b52] transition-colors"
//           >
//             <PencilIcon className="size-4" />
//             Edit
//           </button>

//           <button
//             type="button"
//             onClick={() => setIsExpanded(!isExpanded)}
//             className="ml-1 rounded p-1 text-[#9e9e9e] hover:bg-gray-100/80 transition-colors"
//             aria-label={
//               isExpanded ? "Collapse deal details" : "Expand deal details"
//             }
//           >
//             <ChevronUpIcon
//               className={cn(
//                 "size-5 transition-transform duration-500",
//                 !isExpanded && "rotate-180",
//               )}
//             />
//           </button>
//         </div>
//       </div>

//       <div
//         className={cn(
//           "grid transition-[grid-template-rows] duration-300 ease-in-out",
//           isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
//         )}
//       >
//         <div className="overflow-hidden">
//           <div
//             className={cn(
//               "transition-opacity",
//               isExpanded
//                 ? "opacity-100 duration-700"
//                 : "opacity-0 duration-100",
//             )}
//           >
//             <div className="border-t border-[#f0f0f4]" />

//             <div className="overflow-x-auto">
//               <div className="grid min-w-[960px] grid-cols-[minmax(6rem,1fr)_minmax(5rem,1fr)_minmax(5rem,1fr)_minmax(12rem,1.4fr)_minmax(5rem,1fr)_minmax(12rem,1.4fr)_minmax(5rem,1fr)_minmax(6rem,1fr)_minmax(3rem,0.6fr)] gap-x-4 gap-y-2 px-5 py-4">
//                 {DEAL_DETAILS.map((detail) => (
//                   <div key={detail.label} className="min-w-0 overflow-hidden">
//                     <p className="text-base font-bold text-[#2e3563] truncate">
//                       {detail.label}
//                     </p>
//                     {"isLink" in detail && detail.isLink ? (
//                       <a
//                         href="#"
//                         className="text-sm text-[#2563eb] underline mt-1 block truncate font-medium"
//                       >
//                         {detail.value}
//                       </a>
//                     ) : (
//                       <p className="text-sm text-[#484d58] mt-1 truncate font-medium">
//                         {detail.value}
//                       </p>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

import { ChevronDownIcon, ChevronUpIcon, MoreVerticalIcon, PencilIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { DealDetailItem } from "./DealDetailItem";

const DEAL_DETAILS = [
  { label: "Boostr Deal ID", value: "1999227", isLink: true },
  { label: "Advertiser", value: "Crexont" },
  { label: "Agency", value: "Good Apple" },
  { label: "Deal Dates", value: "01/01/2026-03/31/2026" },
  { label: "Deal Budget", value: "$26,250" },
  { label: "IO Dates", value: "01/01/2026-06/30/2026" },
  { label: "IO Budget", value: "$52,250" },
  { label: "Type", value: "Managed Service" },
] as const;

const DEAL_STATUS_OPTIONS = [
  { value: "live", label: "Live" },
  { value: "draft", label: "Draft" },
  { value: "paused", label: "Paused" },
  { value: "completed", label: "Completed" },
] as const;

const STATUS_OPTIONS = [
  { value: "100", label: "100% ..." },
  { value: "75", label: "75% ..." },
  { value: "50", label: "50% ..." },
  { value: "25", label: "25% ..." },
  { value: "0", label: "0% ..." },
] as const;

export const Deals = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  const [dealStatus, setDealStatus] =
    useState<(typeof DEAL_STATUS_OPTIONS)[number]["value"]>("live");

  const [status, setStatus] =
    useState<(typeof STATUS_OPTIONS)[number]["value"]>("100");

  useEffect(() => {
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
  }, []);

  return (
    <div className="rounded-md border border-[#cdccda] bg-secondary shadow-sm">
      {/* Header */}
      <div className="px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          {/* Title */}
          <div className="min-w-0">
            <h2 className="text-lg font-bold leading-tight text-[#2e3563] sm:text-xl lg:text-2xl">
              Crexont_Good Apple_Crexont 2026
            </h2>

            <p className="mt-1 text-base font-bold text-[#2e3563] sm:text-lg lg:text-xl">
              DTC_01/01/2026-03/31/2026
            </p>
          </div>

          {/* Actions - mobile */}
          <div className="flex w-full flex-col gap-3 md:hidden">
            <div className="flex items-center justify-between gap-2">
              <div className="relative min-w-0 flex-1">
                <select
                  value={dealStatus}
                  onChange={(event) =>
                    setDealStatus(
                      event.target
                        .value as (typeof DEAL_STATUS_OPTIONS)[number]["value"],
                    )
                  }
                  aria-label="Deal status"
                  className="h-9 w-full appearance-none rounded bg-[#e6f4ea] pl-2.5 pr-8 text-sm font-semibold text-[#1b7a3e]"
                >
                  {DEAL_STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-[#1b7a3e]" />
              </div>

              <div className="relative shrink-0" ref={moreMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsMoreMenuOpen((open) => !open)}
                  className="flex h-9 w-9 items-center justify-center rounded text-[#2e3563] hover:bg-gray-100"
                  aria-label="More actions"
                  aria-expanded={isMoreMenuOpen}
                >
                  <MoreVerticalIcon className="size-5" />
                </button>

                {isMoreMenuOpen && (
                  <div className="absolute right-0 top-full z-50 mt-1 min-w-[180px] overflow-hidden rounded-md border border-[#cdccda] bg-white py-1 shadow-lg">
                    <button
                      type="button"
                      onClick={() => setIsMoreMenuOpen(false)}
                      className="flex w-full px-4 py-2.5 text-left text-sm font-semibold text-[#484d58] hover:bg-[#f5f7fa]"
                    >
                      Sync to OMS
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMoreMenuOpen(false)}
                      className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-semibold text-[#e67e22] hover:bg-[#f5f7fa]"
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
                className="mb-1 block text-sm font-semibold text-[#2e3563]"
              >
                Status
              </label>

              <div className="relative">
                <select
                  id="deal-completion-status-mobile"
                  value={status}
                  onChange={(event) =>
                    setStatus(
                      event.target
                        .value as (typeof STATUS_OPTIONS)[number]["value"],
                    )
                  }
                  className="h-10 w-full appearance-none rounded border border-[#cdccda] bg-white py-2 pl-3 pr-8 text-sm font-medium text-[#2e3563]"
                >
                  {STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-[#2e3563]" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded bg-[#2e3563] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#252b52]"
              >
                <PencilIcon className="size-4 shrink-0" />
                Edit
              </button>

              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded text-[#9e9e9e] hover:bg-gray-100"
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

          {/* Actions - desktop */}
          <div className="hidden flex-wrap items-center gap-2 md:flex">
            {/* Deal Status */}
            <div className="relative min-w-[120px]">
              <select
                value={dealStatus}
                onChange={(event) =>
                  setDealStatus(
                    event.target
                      .value as (typeof DEAL_STATUS_OPTIONS)[number]["value"],
                  )
                }
                aria-label="Deal status"
                className="w-full appearance-none rounded bg-[#e6f4ea] py-1.5 pl-2.5 pr-8 text-sm font-semibold text-[#1b7a3e]"
              >
                {DEAL_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-[#1b7a3e]" />
            </div>

            {/* Sync */}
            <button
              type="button"
              className="rounded bg-[#9e9e9e] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#8f8f8f]"
            >
              Sync to OMS
            </button>

            {/* Peach Pod */}
            <button
              type="button"
              className="flex items-center gap-1.5 rounded border border-[#e67e22] bg-[#f8e4d1] px-2.5 py-1.5 text-sm font-semibold text-[#e67e22]"
            >
              <PencilIcon className="size-4" />
              Peach Pod
            </button>

            {/* Status */}
            <div className="relative min-w-[140px]">
              <label
                htmlFor="deal-completion-status"
                className="absolute -top-2 left-2 bg-secondary px-1 text-xs font-semibold text-[#2e3563]"
              >
                Status
              </label>

              <select
                id="deal-completion-status"
                value={status}
                onChange={(event) =>
                  setStatus(
                    event.target
                      .value as (typeof STATUS_OPTIONS)[number]["value"],
                  )
                }
                className="w-full appearance-none rounded border border-[#cdccda] bg-secondary py-2 pl-3 pr-8 text-sm font-medium text-[#2e3563]"
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-[#2e3563]" />
            </div>

            {/* Edit */}
            <button
              type="button"
              className="flex items-center gap-1.5 rounded bg-[#2e3563] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#252b52]"
            >
              <PencilIcon className="size-4" />
              Edit
            </button>

            {/* Expand */}
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="rounded p-1 text-[#9e9e9e] hover:bg-gray-100"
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
      </div>

      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-in-out",
          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "transition-opacity",
              isExpanded
                ? "opacity-100 duration-500"
                : "opacity-0 duration-100",
            )}
          >
            <div className="border-t border-[#f0f0f4] hidden md:block" />

            <div className="grid grid-cols-2 gap-3 px-4 py-4 sm:px-5 md:grid-cols-9 md:gap-x-4 md:gap-y-2">
              {DEAL_DETAILS.map((detail) => (
                <DealDetailItem
                  key={detail.label}
                  label={detail.label}
                  value={detail.value}
                  isLink={"isLink" in detail ? detail.isLink : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
