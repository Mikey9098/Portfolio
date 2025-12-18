import React from "react";
import { motion } from "motion/react";
import Start from "./(components)/Start";
const page = () => {
  return (
    <>
      <div className="w-full h-screen relative">
        <Start />
        <video
          src="/background.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute -z-1 inset-0 w-full h-full object-cover filter blur-sm"
        />
      </div>
    </>
  );
};

export default page;
