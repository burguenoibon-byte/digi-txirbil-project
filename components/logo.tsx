import Image from "next/image";

type LogoProps = {
  className?: string;
};

export function Logo({ className = "h-10 w-auto" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/logo.svg"
        alt=""
        aria-hidden="true"
        width={48}
        height={48}
        className="size-10 shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-[0.08em] text-foreground">
          TXIRBIL
        </span>
        <span className="mt-1 text-[9px] font-semibold tracking-[0.12em] text-muted-foreground">
          MECANIZADOS · PLANTA 4.0
        </span>
      </span>
    </span>
  );
}
