"use client";

import { Canvas } from "@react-three/fiber";
import { Spiral } from "./Spiral";
import { Environment } from "@react-three/drei";
import { Suspense } from "react";
import { EffectComposer, DepthOfField } from "@react-three/postprocessing";
import * as THREE from "three";

export function Scene() {
  return (
    <div className="fixed inset-0 z-0 bg-[#050505]">
      {/* Flatten perspective slightly to match the tight look */}
      <Canvas camera={{ position: [0, 0, 22], fov: 30 }}>
        <fog attach="fog" args={["#050505", 5, 30]} />
        <ambientLight intensity={0.5} />
        
        <Suspense fallback={null}>
          <Spiral />
          <Environment preset="city" />
          
          <EffectComposer>
            <DepthOfField 
              target={new THREE.Vector3(0, 0, 7.5)} 
              focalLength={0.03} 
              bokehScale={2} 
              height={480} 
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
