import { cn } from "@/lib/utils";
import { H75_CTA, H75_JOIN } from "./hybrid75Copy";

/** Same button as the Track page, pointing at the form on this page. */
export function JoinButton({ className }: { className?: string }) {
  return (
    <a
      href={H75_JOIN}
      className={cn(
        "inline-flex min-h-[52px] items-center justify-center rounded-md bg-[#f4d23c] px-8 text-center text-[13px] font-black uppercase tracking-[0.1em] text-[#050505] transition hover:bg-[#e8c935] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4d23c]",
        className
      )}
    >
      {H75_CTA}
    </a>
  );
}

/** Real member app screen in a plain phone outline. */
export function PhoneShot({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[2.6rem] border border-white/20 bg-black p-[7px] shadow-[0_24px_60px_rgba(0,0,0,0.6)]",
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={780}
        height={1640}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full rounded-[2.15rem]"
      />
    </div>
  );
}

/** 75 days, 60 filled. Gaps are spread out because that is how real weeks look. */
export function SeventyFiveGrid() {
  const open = new Set([5, 11, 17, 18, 24, 30, 36, 41, 42, 48, 53, 59, 60, 66, 71]);
  return (
    <figure>
      <div
        role="img"
        aria-label="75 squares, one for each day. 60 are filled and 15 are empty."
        className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-[5px] sm:gap-2"
      >
        {Array.from({ length: 75 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "aspect-square rounded-[3px]",
              open.has(i) ? "border border-white/25" : "bg-[#f4d23c]"
            )}
          />
        ))}
      </div>
      <figcaption className="mt-4 text-sm font-semibold text-white/70">
        This is a finish: 60 good days, 15 that got away.
      </figcaption>
    </figure>
  );
}
