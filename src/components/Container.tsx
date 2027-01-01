import { cn } from "@/utils/utils";

/** Same measure as `.pp-container`: 90% wide, capped at 1440px. */
export default function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("mx-auto w-[90%] max-w-[1440px]", className)}>{children}</div>;
}
