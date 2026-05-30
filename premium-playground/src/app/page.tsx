import { SmoothScroll } from "@/components/SmoothScroll";
import { Scene } from "@/components/SpiralGallery/Scene";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative bg-[#050505] text-white overflow-hidden">
        {/* The 3D Scene in the background */}
        <Scene />
        
        {/* The scrollable track that drives the 3D animation */}
        <div className="relative h-[800vh] w-full pointer-events-none">
          
          {/* UI Elements overlaid on top of the 3D canvas */}

          <div className="fixed bottom-12 left-12 z-10 pointer-events-auto">
             <p className="font-mono text-xs uppercase -rotate-90 origin-bottom-left text-white/70 tracking-widest">
               showreel • 2025
             </p>
          </div>

          <div className="fixed bottom-8 right-8 z-10 pointer-events-auto">
             <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="black" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 9V15H7L12 20V4L7 9H3ZM16.5 12C16.5 10.23 15.48 8.71 14 7.97V16.02C15.48 15.29 16.5 13.77 16.5 12ZM14 3.23V5.29C16.89 6.15 19 8.83 19 12C19 15.17 16.89 17.85 14 18.71V20.77C18.01 19.86 21 16.28 21 12C21 7.72 18.01 4.14 14 3.23Z" />
               </svg>
             </button>
          </div>
        </div>
      </main>
    </SmoothScroll>
  );
}
