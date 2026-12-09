import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { GlassLayer, type GlassMaterial } from "@/components/liquid-glass/glass-layer";

type Size = "sm" | "md" | "lg" | "xl";

type GlassLinkButtonProps = Omit<ComponentProps<typeof Link>, "children" | "className"> & {
  children: ReactNode;
  className?: string;
  material: GlassMaterial;
  size?: Size;
};

const sizes: Record<Size, string> = {
  sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
  md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
  lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
  xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5",
};

export default function GlassLinkButton({
  children,
  className = "",
  material,
  size = "md",
  ...linkProps
}: GlassLinkButtonProps) {
  const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-full";

  return (
    <Link
      {...linkProps}
      data-glass-host=""
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center ${corners} gap-2 font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 ${sizes[size]} ${className}`}
    >
      <GlassLayer material={material} />
      {children}
    </Link>
  );
}
