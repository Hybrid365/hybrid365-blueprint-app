import Image from "next/image";
import { Check, ChevronRight } from "lucide-react";
import { APP_SCREEN_SIZE, type AppScreen } from "@/app/lib/homepage/appScreens";
import { cn } from "@/lib/utils";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4d23c]";

export const startHeading =
  "font-black uppercase tracking-[-0.045em] text-white text-balance";
export const startHeadingBig = cn(startHeading, "text-[clamp(2.25rem,10.4vw,4rem)]/[0.92]");
export const startHeadingMid = cn(startHeading, "text-[clamp(1.94rem,8.6vw,3.25rem)]/[0.92]");
export const startHeadingSmall = cn(startHeading, "text-[25px]/[0.92]");
export const startEyebrow = "text-xs font-bold uppercase tracking-[0.16em] text-[#f4d23c]";
export const startMuted = "text-white/66";
export const startSection = "mx-auto max-w-[1120px] px-4 pb-12 lg:px-10";
export const startCta = cn(
  "flex min-h-[56px] w-full items-center justify-center rounded-md bg-[#f4d23c] px-5 text-center text-[15px] font-black uppercase tracking-[0.06em] text-[#050505] transition hover:bg-[#e8c935] disabled:opacity-60",
  FOCUS
);
export const startRow = cn(
  "flex w-full items-center gap-3.5 rounded-md border border-white/14 bg-[#101010] p-4 text-left transition hover:border-[#f4d23c]/55",
  FOCUS
);
export const startTextLink = cn(
  "inline-flex min-h-[44px] items-center text-[15px] font-extrabold text-[#f4d23c] transition hover:text-white",
  FOCUS
);
export const startPill =
  "inline-block rounded-full border border-[#f4d23c]/40 bg-[#f4d23c]/10 px-2.5 py-1 text-xs font-extrabold text-[#f4d23c]";

export function StartChevron() {
  return <ChevronRight className="h-5 w-5 shrink-0 text-[#f4d23c]" strokeWidth={2.2} aria-hidden />;
}

export function StartTick({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 border-b border-white/10 py-3 text-base leading-[1.35]">
      <Check
        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#f4d23c]"
        strokeWidth={2.4}
        aria-hidden
      />
      <span>{children}</span>
    </li>
  );
}

export function StartNumber({ n }: { n: number }) {
  return (
    <span
      aria-hidden
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f4d23c] text-sm font-black text-[#050505]"
    >
      {n}
    </span>
  );
}

/** Photo above the text on phones, soft-edged beside it on desktop. */
export function StartSplit({
  photo,
  photoClassName,
  hidePhotoOnPhone = false,
  priority = false,
  children,
}: {
  photo: { src: string; alt: string; position: string };
  photoClassName?: string;
  hidePhotoOnPhone?: boolean;
  priority?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 lg:items-center lg:gap-14">
      <div
        className={cn(
          "relative -mx-4 h-[250px] overflow-hidden lg:order-2 lg:mx-0 lg:h-[620px] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,transparent,#000_28%,#000_82%,transparent),linear-gradient(transparent,#000_9%,#000_68%,transparent)]",
          hidePhotoOnPhone && "hidden lg:block",
          photoClassName
        )}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority={priority}
          className="object-cover"
          style={{ objectPosition: photo.position }}
          sizes="(max-width: 1023px) 100vw, 520px"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,#050505_2%,rgba(5,5,5,0.55)_34%,rgba(5,5,5,0)_70%)]"
        />
      </div>
      <div className={cn("relative z-10 min-w-0 lg:mt-0", hidePhotoOnPhone ? "mt-2" : "-mt-21")}>
        {children}
      </div>
    </div>
  );
}

export function AppScreenImage({
  screen,
  className,
  sizes = "240px",
  priority,
}: {
  screen: AppScreen;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={screen.src}
      alt={screen.alt}
      width={APP_SCREEN_SIZE.width}
      height={APP_SCREEN_SIZE.height}
      sizes={sizes}
      priority={priority}
      className={cn("h-auto shrink-0", className)}
    />
  );
}

/** Two app screens side by side, fading out at the bottom. */
export function AppScreenPair({ screens }: { screens: readonly [AppScreen, AppScreen] }) {
  return (
    <div className="flex h-[330px] items-start justify-center gap-3 overflow-hidden [mask-image:linear-gradient(#000_76%,transparent)] lg:h-[440px]">
      <AppScreenImage screen={screens[0]} className="w-[min(47%,230px)]" />
      <AppScreenImage screen={screens[1]} className="mt-[26px] w-[min(47%,230px)]" />
    </div>
  );
}
