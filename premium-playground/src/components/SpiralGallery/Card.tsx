import { forwardRef, useState } from "react";
import { Html, Image } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const Card = forwardRef<THREE.Group, { url: string; label: string }>((props, ref) => {
  const [hovered, setHovered] = useState(false);

  // Snappy hover scale animation
  useFrame((state, delta) => {
    if (ref && typeof ref !== "function" && ref.current) {
      const targetScale = hovered ? 1.05 : 1;
      ref.current.scale.setScalar(THREE.MathUtils.damp(ref.current.scale.x, targetScale, 6, delta));
    }
  });

  // Portrait dimensions to match the reference
  const width = 2.2;
  const height = 3.2;

  return (
    <group ref={ref}>
      {/* 
        Using Drei's Image gives us a perfect flat plane with a custom shader 
        that natively supports flawless rounded corners without any alpha map artifacts!
      */}
      <Image
        url={props.url}
        transparent
        radius={0.12} // Apple-like smooth rounded corners
        scale={[width, height]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      />

      {/* The Hover Popup */}
      <Html
        position={[0, -height / 2 + 0.2, 0.1]}
        center
        style={{
          transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
          opacity: hovered ? 1 : 0,
          transform: `scale(${hovered ? 1 : 0.5}) translateY(${hovered ? 0 : 15}px)`,
          pointerEvents: "none",
        }}
        zIndexRange={[100, 0]}
      >
        <div className="bg-white text-black pl-1.5 pr-4 py-1.5 rounded-[12px] font-medium text-sm flex items-center gap-3 shadow-2xl whitespace-nowrap">
          <div className="w-8 h-8 rounded-[8px] overflow-hidden bg-black/5 shadow-inner">
            <img src={props.url} className="w-full h-full object-cover" alt="thumbnail" />
          </div>
          {props.label}
        </div>
      </Html>
    </group>
  );
});
Card.displayName = "Card";
