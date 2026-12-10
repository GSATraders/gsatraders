interface CurvedBannerEdgesProps {
  bottomColor: string;
  topColor?: string;
  topOffset?: boolean;
}

export default function CurvedBannerEdges({
  bottomColor,
  topColor = "#FFFFFF",
  topOffset = false,
}: CurvedBannerEdgesProps) {
  return (
    <>
      {!topOffset && (
        <div className="pointer-events-none absolute inset-x-0 top-0" aria-hidden="true">
          <svg viewBox="0 0 1440 96" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="block h-12 w-full md:h-20">
            <path d="M0 0H1440V38C1300 16 1190 4 1040 20C840 42 700 82 500 58C300 34 160 8 0 46V0Z" fill={topColor} />
          </svg>
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0" aria-hidden="true">
        <svg viewBox="0 0 1440 96" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="block h-12 w-full md:h-20">
          <path d="M0 64C200 32 360 8 540 28C720 48 890 90 1080 68C1240 48 1330 12 1440 32V96H0Z" fill={bottomColor} />
        </svg>
      </div>
    </>
  );
}
