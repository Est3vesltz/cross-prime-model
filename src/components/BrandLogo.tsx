import { useBrand } from "@/lib/brand";

export function BrandLogo({ className = "size-9" }: { className?: string }) {
  const { brand } = useBrand();

  if (brand.logoUrl) {
    return (
      <img
        src={brand.logoUrl}
        alt="Logo"
        className={`${className} shrink-0 rounded-full object-contain`}
      />
    );
  }

  return (
    <span
      className={`${className} grid shrink-0 place-items-center rounded-full border border-dashed border-primary/50 bg-secondary px-1 text-center text-[9px] leading-none font-semibold text-primary break-words`}
    >
      {brand.logoText}
    </span>
  );
}
