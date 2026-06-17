import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/utils";

type LinkProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
};

export const Link = ({ href, children, className, ...props }: LinkProps) => {
  return (
    <a
      href={href}
      className={cn(
        "text-sm text-gray-500 hover:text-gray-700 underline",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
};
