import { motion } from "motion/react";
import { useState } from "react";
export const Mario = ({
  className,
  position,
}: {
  className?: string;
  position: { x?: any[]; y?: any[] };
}) => {
  const [isJumping, setIsJumping] = useState(false);
  return (
    <motion.img
      src={isJumping ? "/Jump.png" : "/Idle.png"}
      alt="Mario character"
      width={200}
      height={200}
      onAnimationStart={() => {
        setIsJumping(true);
      }}
      onAnimationComplete={() => {
        setIsJumping(false);
      }}
      className={"absolute top-0 left-0"}
      animate={{
        ...position,
        opacity: 1,
      }}
      transition={{
        x: { duration: 0.8, ease: "linear" },
        y: {
          duration: 0.4,
          ease: "linear",
        },
      }}
    />
  );
  return (
    <motion.img
      src="/Standing.png"
      alt="Mario character"
      width={200}
      height={200}
      className={className}
      //   className="absolute transform translate-y-50 -translate-x-115"
      initial={{ y: 300, opacity: 0 }}
      animate={{ y: -160, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
    />
  );
};
