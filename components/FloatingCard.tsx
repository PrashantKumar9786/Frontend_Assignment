// components/FloatingCard.tsx
import clsx from "clsx";
import { ReactNode } from "react";

type Props = {
  color: "blue" | "orange" | "dark" | "light";
  rotation?: string;
  icon: ReactNode;
  label?: string;
  children?: ReactNode; // for custom John Doe card
  className?: string;
};

export default function FloatingCard({
  color,
  rotation = "",
  icon,
  label,
  children,
}: Props) {
  const colorStyles = {
    blue: "bg-[#2266E2] text-white",
    orange: "bg-[#F7802A] text-white",
    dark: "bg-[#27213C] text-white",
    light: "bg-blue-100 text-[#27213C]",
  }[color];

  return (
    <div
      className={clsx(
        "flex items-center gap-3 px-5 py-3 rounded-full text-lg font-semibold shadow-lg",
        colorStyles,
        rotation,
      )}
      style={{ minWidth: label ? 228 : 300 }}
    >
      {icon}
      {label ? label : children}
    </div>
  );
}
