import { ArrowLeft } from "lucide-react";
import GlassLinkButton from "@/components/GlassLinkButton";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 pt-24">
      <p className="text-xs font-semibold tracking-widest uppercase text-[#2980B9] mb-3">404</p>
      <h1 className="text-3xl font-bold text-[#0D1F3C] mb-4">Page not found</h1>
      <p className="text-base text-[#0D1F3C]/60 max-w-md mb-8">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <GlassLinkButton href="/" material="tinted" size="lg" className="rounded-2xl bg-[#0D1F3C] text-white hover:bg-[#1A5276]">
        <ArrowLeft size={14} />
        Back to home
      </GlassLinkButton>
    </div>
  );
}
