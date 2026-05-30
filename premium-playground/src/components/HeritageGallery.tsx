"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1529139574466-a303027c028b?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop",
];

function ImageCard({ src, index, progress, total }: { src: string, index: number, progress: MotionValue<number>, total: number }) {
  // Map the overall scroll progress (0 to 1) to an "active" card index (0 to total - 1).
  const activeIndex = useTransform(progress, [0, 1], [0, total - 1]);
  
  // Calculate the distance (offset) of THIS card from the currently active center card.
  // When offset is 0, this card is perfectly centered.
  // When offset is negative, this card is to the left/bottom.
  // When offset is positive, this card is to the right/top.
  const offset = useTransform(activeIndex, (v) => index - v);
  
  // Map the dynamic offset to our 3D position!
  // This causes the entire gallery to glide diagonally across the screen.
  
  // X moves horizontally (the surfing motion)
  const x = useTransform(offset, (v) => `${v * 18}vw`);
  
  // Y moves in a CURVE. 
  // (v * -10) creates the diagonal slope.
  // (v * v * 2.5) creates a parabolic arc, making it a curve rather than a straight line.
  const y = useTransform(offset, (v) => `${(v * -10) + (v * v * 2.5)}vh`);
  
  // Rotations for the 3D perspective
  const rotateY = useTransform(offset, (v) => v * -15);
  
  // Adding rotateZ tilts the cards as they move along the curve, enhancing the "sweeping" motion
  const rotateZ = useTransform(offset, (v) => v * 4);
  
  const z = useTransform(offset, (v) => Math.abs(v) * -80);
  const scale = useTransform(offset, (v) => 1 - Math.abs(v) * 0.05);
  
  // Center card always has highest z-index
  const zIndex = useTransform(offset, (v) => 10 - Math.round(Math.abs(v)));

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 w-[50vw] md:w-[22vw] aspect-[3/4] overflow-hidden shadow-2xl bg-zinc-900"
      style={{
        x: "-50%",
        y: "-50%",
        translateX: x,
        translateY: y,
        rotateY: rotateY,
        rotateZ: rotateZ,
        translateZ: z,
        scale: scale,
        zIndex: zIndex,
      }}
    >
      <div className="absolute top-4 left-4 z-20 font-mono text-[10px] text-white mix-blend-difference">
        0{index + 1}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`Heritage Collection ${index + 1}`}
        className="w-full h-full object-cover"
      />
    </motion.div>
  );
}

export function HeritageGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-[#0a0a0a]">
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        
        {/* Typographical Header - Left Aligned */}
        <div className="absolute left-8 md:left-24 z-30 pointer-events-none mix-blend-difference">
          <h1 className="text-5xl md:text-[7rem] font-medium tracking-tighter text-white uppercase leading-[0.85] text-left">
            Heritage FW25/26 <br/>
            <span className="flex items-start">
              Collection
              <sup className="text-lg md:text-2xl ml-4 mt-2 font-mono text-white tracking-normal normal-case">(16)</sup>
            </span>
          </h1>
        </div>

        {/* 3D Image Track */}
        <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: "1000px" }}>
          {images.map((src, i) => (
            <ImageCard key={i} src={src} index={i} total={images.length} progress={scrollYProgress} />
          ))}
        </div>

        {/* Helper UI */}
        <div className="absolute bottom-8 right-8 font-mono text-[10px] text-white tracking-widest uppercase mix-blend-difference">
          Scroll to Surf
        </div>
      </div>
    </section>
  );
}
