import { cn } from "@/lib/utils";

type CardProps = React.HTMLAttributes<HTMLElement>;

export const Card = ({ className, ...props }: CardProps) => {
  return (
    <section
      className={cn("bg-secondary flex flex-col h-full rounded-xl", className)}
      {...props}
    />
  );
};

export const CardHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) => {
  return (
    <header
      className={cn("flex items-center gap-2.5 p-6", className)}
      {...props}
    />
  );
};

export const CardTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => {
  return (
    <h3
      className={cn("font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  );
};

export const CardContent = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
};
