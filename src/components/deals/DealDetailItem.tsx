type DealDetailItemProps = {
  label: string;
  value: string;
  isLink?: boolean;
};

export const DealDetailItem = ({ label, value, isLink }: DealDetailItemProps) => {
  return (
    <div className="min-w-0 overflow-hidden rounded-md border border-border-default bg-white p-3 md:rounded-none md:border-0 md:bg-transparent md:p-0">
      <p className="truncate text-sm font-bold text-text-primary md:text-base">
        {label}
      </p>

      {isLink ? (
        <a
          href="#"
          className="mt-1 block truncate text-sm font-medium text-chart-blue underline"
          title={value}
        >
          {value}
        </a>
      ) : (
        <p
          className="mt-1 truncate text-sm font-medium text-text-secondary"
          title={value || undefined}
        >
          {value}
        </p>
      )}
    </div>
  );
};
