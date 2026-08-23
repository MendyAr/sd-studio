import type { ReactNode } from "react";

/** Matches the mockup's .wrap: max-width:1240px, centered, responsive gutters. */
export function Wrap({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "nav";
}) {
  return (
    <Tag className={`mx-auto max-w-[1240px] px-[18px] sm:px-7 ${className}`}>
      {children}
    </Tag>
  );
}
