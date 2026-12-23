import Image from "next/image";

type BrandLogoProps = {
  compactOnMobile?: boolean;
  priority?: boolean;
};

export default function BrandLogo({
  compactOnMobile = false,
  priority = false,
}: BrandLogoProps) {
  if (compactOnMobile) {
    return (
      <>
        <Image
          src="/logo/pfs-connect-icon-for-dark-background.svg"
          alt="PFS Connect"
          width={35}
          height={40}
          priority={priority}
          className="sm:hidden"
          style={{ height: 40, width: "auto" }}
        />
        <Image
          src="/logo/pfs-connect-horizontal-for-dark-background.svg"
          alt="PFS Connect"
          width={174}
          height={40}
          priority={priority}
          className="hidden sm:block"
          style={{ height: 40, width: "auto" }}
        />
      </>
    );
  }

  return (
    <Image
      src="/logo/pfs-connect-horizontal-for-dark-background.svg"
      alt="PFS Connect"
      width={174}
      height={40}
      priority={priority}
      style={{ height: 40, width: "auto" }}
    />
  );
}
