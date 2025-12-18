import { motion } from "motion/react";
export const Tunnel = ({
  size = "sm",
  onClick,
  className,
}: {
  size?: "sm" | "lg";
  onClick?: () => void;
  className?: string;
}) => {
  return (
    <motion.img
      src="/tunnel.png"
      alt="SmallTunnel"
      width={size === "sm" ? 250 : 400}
      onClick={onClick}
      height={size === "sm" ? 220 : 500}
      className={`h-[50vh] absolute bottom-0   ${className}`}
      // initial={{ y: 300, opacity: 0 }}
      // animate={{ y: 0, opacity: 1 }}
      // transition={{ duration: 0.3, ease: "easeOut", delay: 0.6 }}
    />
  );
};
