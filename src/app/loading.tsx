import { SparkBoltMark } from "@/components/brand/SparkLogo";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 bg-white text-brand-primary dark:bg-[#0B0B0B]">
      <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-cream shadow-sm dark:bg-white/[0.06]">
        <div className="absolute inset-0 animate-ping rounded-2xl border-2 border-brand-primary/30" />
        <SparkBoltMark className="h-12 w-12 animate-pulse" />
      </div>
      <p className="animate-pulse font-serif text-lg font-medium text-brand-dark dark:text-white">
        Loading SPARK...
      </p>
    </div>
  );
}
