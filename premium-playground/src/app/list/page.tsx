export default function ListPage() {
  // Generate some dummy image items to scroll past
  const items = Array.from({ length: 10 }, (_, i) => {
    // We use picsum.photos for reliable high-quality placeholder photography
    const imageUrl = `https://picsum.photos/seed/${i + 100}/1200/800`;
    
    return (
      <div 
        key={i}
        className="w-full max-w-5xl mx-auto h-[600px] rounded-3xl mb-16 overflow-hidden relative shadow-2xl"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={imageUrl} 
          alt={`Gallery Image ${i + 1}`}
          className="w-full h-full object-cover"
        />
        {/* Subtle overlay for contrast */}
        <div className="absolute inset-0 bg-black/10" />
      </div>
    );
  });

  return (
    <main className="min-h-screen bg-[#050505] pt-32 pb-24 px-8">
      <div className="max-w-4xl mx-auto mb-20 text-center">
        <h1 className="text-5xl font-bold text-white mb-4">Image Refraction Test</h1>
        <p className="text-white/60 text-lg">Scroll down to see how the glassmorphism warps and refracts complex photography.</p>
      </div>
      
      {items}
    </main>
  );
}
