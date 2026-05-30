"use client";

import Link from "next/link";
import { useEffect, useState, useRef, useId } from "react";

export function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const feImageRef = useRef<SVGFEImageElement>(null);
  
  // Create a unique ID for the filter to avoid collisions if multiple instances exist
  const filterId = useId().replace(/:/g, "-");
  const filterName = `glass-filter-${filterId}`;
  const redGradName = `red-grad-${filterId}`;
  const blueGradName = `blue-grad-${filterId}`;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ShuttleTV Glassmorphism Engine
  useEffect(() => {
    if (!containerRef.current || !feImageRef.current) return;

    const updateSvg = () => {
      if (!containerRef.current || !feImageRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const width = rect.width || 400;
      const height = rect.height || 200;
      
      // Math ripped perfectly from ShuttleTV
      // borderWidth = 0.07, borderRadius = 20, brightness = 50, opacity = 0.93, blur = 11
      const s = 0.5 * 0.07 * Math.min(width, height);
      
      const svgString = `
        <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${redGradName}" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stop-color="#0000"/>
              <stop offset="100%" stop-color="red"/>
            </linearGradient>
            <linearGradient id="${blueGradName}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#0000"/>
              <stop offset="100%" stop-color="blue"/>
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="${width}" height="${height}" fill="black"></rect>
          <rect x="0" y="0" width="${width}" height="${height}" rx="20" fill="url(#${redGradName})" />
          <rect x="0" y="0" width="${width}" height="${height}" rx="20" fill="url(#${blueGradName})" style="mix-blend-mode: screen" />
          <rect x="${s}" y="${s}" width="${width - 2 * s}" height="${height - 2 * s}" rx="20" fill="hsl(0 0% 50% / 0.93)" style="filter:blur(11px)" />
        </svg>
      `;
      
      // Inject directly as a base64 Data URI to guarantee execution and prevent escaping bugs
      const base64DataUri = `data:image/svg+xml;base64,${window.btoa(svgString)}`;
      feImageRef.current.setAttribute("href", base64DataUri);
    };

    // Run initially
    updateSvg();

    // Attach ResizeObserver to handle dynamic width changes perfectly
    const observer = new ResizeObserver(() => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => updateSvg(), { timeout: 100 });
      } else {
        setTimeout(updateSvg, 0);
      }
    });

    observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
    };
  }, [redGradName, blueGradName]);

  return (
    <>
      {/* Background glowing orb to show off the glassmorphism */}
      <div className="fixed top-[-150px] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 rounded-[100%] blur-[80px] opacity-40 pointer-events-none z-[90] animate-[pulse_4s_ease-in-out_infinite]" />
      
      <nav className="fixed top-4 left-0 right-0 z-[100] flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto">
        <div 
          ref={containerRef}
          className="relative flex items-center justify-center overflow-hidden transition-all duration-500 ease-out flex items-center gap-1 px-1 py-0.5"
          style={{
            borderRadius: "20px",
            background: scrolled ? "rgba(0, 0, 0, 0.4)" : "rgba(0, 0, 0, 0.2)",
            backdropFilter: `url(#${filterName}) saturate(1.2)`, 
            WebkitBackdropFilter: `url(#${filterName}) saturate(1.2)`,
            boxShadow: "rgba(255, 255, 255, 0.1) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0.2) 0px 8px 24px",
            transform: "translateZ(0)",
          }}
        >
          {/* Advanced SVG Chromatic Aberration Filter */}
          <svg className="absolute inset-0 opacity-0 -z-10 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id={filterName} colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
                <feImage ref={feImageRef} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
                <feDisplacementMap in="SourceGraphic" in2="map" id="redchannel" result="dispRed" scale="-180" xChannelSelector="R" yChannelSelector="G" />
                <feColorMatrix in="dispRed" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
                <feDisplacementMap in="SourceGraphic" in2="map" id="greenchannel" result="dispGreen" scale="-170" xChannelSelector="R" yChannelSelector="G" />
                <feColorMatrix in="dispGreen" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green" />
                <feDisplacementMap in="SourceGraphic" in2="map" id="bluechannel" result="dispBlue" scale="-160" xChannelSelector="R" yChannelSelector="G" />
                <feColorMatrix in="dispBlue" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue" />
                <feBlend in="red" in2="green" mode="screen" result="rg" />
                <feBlend in="rg" in2="blue" mode="screen" result="output" />
                <feGaussianBlur in="output" stdDeviation="0.7" />
              </filter>
            </defs>
          </svg>

          {/* Navigation Content */}
          <div className="w-full h-full flex items-center justify-center p-1 rounded-[inherit] relative z-10">
            {/* Links */}
            <div className="flex items-center gap-1">
              <Link href="/spiral" className="relative px-4 py-1.5 transition-colors hover:bg-white/5 rounded-full">
                <span className="relative z-10 text-[13px] font-medium text-white/70 hover:text-white transition-colors">Spiral</span>
              </Link>
              <Link href="/list" className="relative px-4 py-1.5 transition-colors hover:bg-white/5 rounded-full">
                <span className="relative z-10 text-[13px] font-medium text-white/70 hover:text-white transition-colors">List</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
    </>
  );
}
