"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { Mario } from "./Mario";
import { Tunnel } from "./Tunnel";

export const Scene = () => {
  const [started, setStarted] = React.useState(false);
  const [marioCurrentPosition, setMarioCurrentPosition] = useState<{
    x: Array<number | string>;
    y: Array<number | string>;
  }>({
    x: [110, 110, 110],
    y: ["100%", "40%", "30vh"],
  });

  return (
    <>
      <div className="absolute inset-0">
        <div className="flex items-center justify-center h-full ">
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
                <div className="w-full h-full overflow-hidden">
                  <Mario position={marioCurrentPosition}></Mario>
                  <Tunnel className="absolute -bottom-7" size="lg"></Tunnel>
                  <Tunnel
                    className="absolute -bottom-7 left-150"
                    size="sm"
                    onClick={() => {
                      setMarioCurrentPosition({
                        x: [110, 400, 500, 630],
                        y: [340, 200, 300, 500],
                      });
                    }}
                  ></Tunnel>
                </div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};
