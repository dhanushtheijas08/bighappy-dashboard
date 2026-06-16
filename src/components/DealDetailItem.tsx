type DealDetailItemProps = {
  label: string;
  value: string;
  isLink?: boolean;
};

export const DealDetailItem = ({ label, value, isLink }: DealDetailItemProps) => {
  return (
    <div className="min-w-0 overflow-hidden rounded-md border border-[#ccccd2] bg-white p-3 md:rounded-none md:border-0 md:bg-transparent md:p-0">
      <p className="truncate text-sm font-bold text-[#2e3563] md:text-base">
        {label}
      </p>

      {isLink ? (
        <a
          href="#"
          className="mt-1 block truncate text-sm font-medium text-[#2563eb] underline"
          title={value}
        >
          {value}
        </a>
      ) : (
        <p
          className="mt-1 truncate text-sm font-medium text-[#484d58]"
          title={value || undefined}
        >
          {value}
        </p>
      )}
    </div>
  );
};
