import Image from "next/image";

type BrandLogoProps = {
  homeHref?: string;
  homeLabel?: string;
  reversed?: boolean;
};

export function BrandLogo({ homeHref = "/", homeLabel = "ApnaTask home", reversed = false }: BrandLogoProps) {
  return (
    <a className={`brand${reversed ? " brand-reversed" : ""}`} href={homeHref} aria-label={homeLabel}>
      <span className="brand-mark" aria-hidden="true">
        <Image
          src={reversed ? "/brand/apnatask-mark.svg" : "/brand/apnatask-mark-green.svg"}
          alt=""
          width={42}
          height={42}
          priority
        />
      </span>
      <span>ApnaTask</span>
    </a>
  );
}
