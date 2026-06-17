import { BellIcon } from "lucide-react";
import { Logo } from "@/components/common/Logo";

import uLogo from "@/assets/u-logo.svg";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-secondary shadow">
      <div className="mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="User actions">
          <ul className="flex items-center sm:gap-1">
            <li>
              <button
                type="button"
                aria-label="View notifications (66 unread notifications)"
                className="relative rounded-full p-2 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
              >
                <BellIcon
                  className="size-5 text-text-primary fill-text-primary sm:size-6"
                  aria-hidden="true"
                />

                <span
                  className="absolute right-1 top-1 flex min-h-4 min-w-4 items-center justify-center rounded-full border border-white bg-danger px-1 text-[8px] font-bold text-white"
                  aria-hidden="true"
                >
                  66
                </span>
              </button>
            </li>

            <li className="hidden md:block">
              <button
                type="button"
                aria-label="Open menu"
                className="flex flex-col gap-0.5 p-2.5 px-4 rounded-full transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <span
                  className="size-1 rounded-full bg-border-default"
                  aria-hidden="true"
                />
                <span
                  className="size-1 rounded-full bg-border-default"
                  aria-hidden="true"
                />
                <span
                  className="size-1 rounded-full bg-border-default"
                  aria-hidden="true"
                />
              </button>
            </li>

            <li className="hidden md:block">
              <button
                type="button"
                aria-label="Open profile"
                className="rounded-full transition-opacity hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
              >
                <img
                  src={uLogo}
                  alt="User profile"
                  className="size-8 lg:size-9"
                />
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
