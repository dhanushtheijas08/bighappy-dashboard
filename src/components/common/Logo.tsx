import primaryLogo from "@/assets/primary-logo.svg";
import secondaryLogo from "@/assets/secondary-logo.png";
import { Link } from "@/components/common/Link";

export const Logo = () => {
  return (
    <Link href="/" className="flex w-fit gap-1 items-center">
      <img src={primaryLogo} alt="logo" className="h-6" />
      <div className="w-[1.60px] h-8 bg-border-default mr-px" />
      <img src={secondaryLogo} alt="logo" className="h-6" />
    </Link>
  );
};
