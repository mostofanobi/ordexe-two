import type { ReactNode } from "react";
import type { StoneBackdropConfig } from "@/types/landing";

type StoneBackdropProps = {
  backdrop: StoneBackdropConfig;
  className?: string;
  children?: ReactNode;
};

export default function StoneBackdrop({
  backdrop,
  className = "",
  children,
}: StoneBackdropProps) {
  return (
    <div
      className={className}
      style={{
        backgroundColor: backdrop.palette.color,
        backgroundImage: backdrop.palette.gradient,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_75%_at_50%_0%,rgba(255,255,255,0.22)_0%,transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `url("${backdrop.stoneUrl}")`,
          backgroundSize: backdrop.stoneSize ?? "cover",
          backgroundPosition: backdrop.stonePosition ?? "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      {children}
    </div>
  );
}
