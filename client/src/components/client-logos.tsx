import { useEffect, useRef } from "react";

const clientLogos = [
  { id: 1, src: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/client-1.png", alt: "Client 1" },
  { id: 2, src: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/client-2.png", alt: "Client 2" },
  { id: 3, src: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/client-3.png", alt: "Client 3" },
  { id: 4, src: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/client-4.png", alt: "Client 4" },
  { id: 5, src: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/client-5.png", alt: "Client 5" }
];

export default function ClientLogos() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap && sectionRef.current) {
      const gsap = window.gsap;
      
      // Marquee animation for client logos
      gsap.to(".client-logos-row", {
        duration: 20,
        x: "-100%",
        repeat: -1,
        ease: "none"
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-muted" data-testid="client-logos-section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12" data-testid="clients-header">
          <h2 className="text-3xl font-paperlogy font-bold mb-4">Trusted by Amazing Clients</h2>
        </div>
        
        <div className="relative overflow-hidden">
          <div className="flex space-x-12">
            <div className="client-logos-row flex space-x-12 min-w-full" data-testid="logos-row-1">
              {clientLogos.map((logo) => (
                <img
                  key={`first-${logo.id}`}
                  src={logo.src}
                  alt={logo.alt}
                  className="client-logo h-12 flex-shrink-0"
                  data-testid={`client-logo-${logo.id}`}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://via.placeholder.com/120x48/666666/ffffff?text=Client${logo.id}`;
                  }}
                />
              ))}
            </div>
            
            {/* Duplicate for seamless loop */}
            <div className="client-logos-row flex space-x-12 min-w-full" data-testid="logos-row-2">
              {clientLogos.map((logo) => (
                <img
                  key={`second-${logo.id}`}
                  src={logo.src}
                  alt={logo.alt}
                  className="client-logo h-12 flex-shrink-0"
                  data-testid={`client-logo-duplicate-${logo.id}`}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://via.placeholder.com/120x48/666666/ffffff?text=Client${logo.id}`;
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
