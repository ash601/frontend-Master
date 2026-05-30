import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { Card } from "./Card";

// Using original portrait images
const images = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
  "/images/6.jpg",
  "/images/7.jpg",
  "/images/8.jpg",
  "/images/9.jpg",
  "/images/10.jpg",
];

const labels = [
  "Thought", "Woodstock", "Chromatik", "Vibe", "Motion", 
  "Design", "Code", "Art", "Vision", "Future"
];

export function Spiral() {
  // Duplicate images to have enough cards for a gentle, seamless wrap
  const allImages = [...images, ...images]; 
  const allLabels = [...labels, ...labels];

  const radius = 7.5; // Much wider ring, cards are further from center
  const heightStep = 0.55; // Very gentle vertical drop
  const angleStep = Math.PI * 0.16; // 28 degrees creates a clean horizontal gap between cards

  const cardsRef = useRef<THREE.Group[]>([]);

  // Physics state
  const offsetRef = useRef(0);
  const prevScrollRef = useRef(typeof window !== "undefined" ? window.scrollY : 0);
  const directionRef = useRef(1);

  const numCards = allImages.length;
  const totalHeight = numCards * heightStep;

  useFrame((state, delta) => {
    const scrollY = window.scrollY;
    let scrollDelta = scrollY - prevScrollRef.current;
    
    if (Math.abs(scrollDelta) > window.innerHeight / 2) {
      scrollDelta = 0;
    }
    prevScrollRef.current = scrollY;

    if (scrollDelta > 0) directionRef.current = 1;
    if (scrollDelta < 0) directionRef.current = -1;
    
    const scrollSpeed = 0.005;
    const driftSpeed = 0.3; 
    
    offsetRef.current += (scrollDelta * scrollSpeed) + (directionRef.current * driftSpeed * delta);

    cardsRef.current.forEach((card, i) => {
      if (!card) return;

      let cardOffset = offsetRef.current + i * heightStep;
      cardOffset = ((cardOffset % totalHeight) + totalHeight) % totalHeight; 
      
      const y = cardOffset - totalHeight / 2;
      
      // Calculate angle relative to Y so center card perfectly faces camera
      const angle = (y / heightStep) * angleStep;

      // Position flat planes in a ring
      card.position.x = Math.sin(angle) * radius;
      card.position.z = Math.cos(angle) * radius;
      card.position.y = y;

      // Rotate flat planes to face outwards from the center
      card.rotation.y = angle;
    });
  });

  return (
    <group>
      {allImages.map((url, i) => (
        <Card 
          key={i} 
          ref={(el) => {
            if (el) cardsRef.current[i] = el;
          }}
          url={url} 
          label={allLabels[i]} 
        />
      ))}
    </group>
  );
}
