"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

const MotionImage = motion(Image);

const Start = () => {
  const [started, setStarted] = React.useState(false);
  const [isMoveStart, setIsMoveStart] = React.useState(false);
  const [play, setPlay] = useState(false);
  const [positionX, setPosition] = useState<any>({
    x: [],
    y: [],
  });

  return (
    <>
      <div className="w-full h-screen flex justify-center items-center overflow-hidden">
        {!started && (
          <button
            className="text-5xl z-20 text-white"
            onClick={() => setStarted(true)}
          >
            Start
          </button>
        )}

        <AnimatePresence>
          {started && (
            <>
              <div className="">
                <div className="relative size-100">
                  {isMoveStart ? (
                    <JumpingMario
                      position={positionX}
                      setPosition={setPosition}
                      play={play}
                    />
                  ) : (
                    <Mario />
                  )}
                  <Stuffs />
                </div>
                <div className="fixed flex gap-20">
                  <Tunnel
                    label="About me"
                    setIsMoveStart={setIsMoveStart}
                    setPosition={setPosition}
                    setPlay={setPlay}
                  />
                  <Tunnel
                    label="Projects"
                    setIsMoveStart={setIsMoveStart}
                    setPosition={setPosition}
                    setPlay={setPlay}
                  />
                  <Tunnel
                    label="Contact"
                    setIsMoveStart={setIsMoveStart}
                    setPosition={setPosition}
                    setPlay={setPlay}
                  />
                </div>
              </div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Start;

const Tunnel: React.FC<any> = ({
  label,
  setIsMoveStart,
  setPosition,
  setPlay,
}) => {
  return (
    <motion.div
      className=" flex flex-col"
      onTap={(event, info) => {
        setIsMoveStart(true);
        setPosition({
          x: info.point.x - 500,
          y: -info.point.y,
        });

        setPlay(true);
      }}
    >
      <MultiTunnel />
      <h1 className="fixed ml-15 text-4xl">{label}</h1>
    </motion.div>
  );
};
const Stuffs = () => {
  return (
    <>
      <div>
        <MotionImage
          src="/tunnel.png"
          alt="Tunnel"
          width={400}
          height={400}
          className="absolute transform translate-y-50 -translate-x-140"
          initial={{ y: 300, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </>
  );
};

const Mario = () => {
  return (
    <MotionImage
      src="/Standing.png"
      alt="Mario character"
      width={200}
      height={200}
      className="absolute transform translate-y-50 -translate-x-115"
      initial={{ y: 300, opacity: 0 }}
      animate={{ y: -160, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
    />
  );
};

const JumpingMario: React.FC<any> = ({ position, play }) => {
  return (
    <MotionImage
      src="/Jump.png"
      alt="Mario character"
      width={200}
      height={200}
      className="absolute transform translate-y-50 -translate-x-115"
      initial={{ y: -160, opacity: 1 }}
      animate={
        play
          ? {
              x: position.x,
              y: position.y,
            }
          : {}
      }
      transition={{
        x: { duration: 0.8, ease: "linear" },
        y: { duration: 0.4, ease: "easeOut", repeat: 1, repeatType: "reverse" },
      }}
    />
  );
};
const MultiTunnel = () => {
  return (
    <MotionImage
      src="/tunnel.png"
      alt="SmallTunnel"
      width={250}
      height={220}
      className="relative"
      initial={{ y: 300, opacity: 0 }}
      animate={{ y: -80, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut", delay: 0.6 }}
    />
  );
};
