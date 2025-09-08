import { useEffect, useRef } from "react";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap && heroRef.current) {
      const gsap = window.gsap;
      
      // Hero content animations
      gsap.from(contentRef.current, {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: "power3.out",
        delay: 0.2
      });

      gsap.from(imageRef.current, {
        duration: 1.2,
        x: 50,
        opacity: 0,
        ease: "power3.out",
        delay: 0.4
      });
    }
  }, []);

  return (
    <section 
      ref={heroRef}
      className="min-h-screen flex items-center hero-gradient pt-20" 
      data-testid="hero-section"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div ref={contentRef} className="space-y-8" data-testid="hero-content">
            <div className="space-y-4">
              <p className="text-muted-foreground text-sm uppercase tracking-wider font-medium">
                NEED AN AWESOME
              </p>
              <h1 className="text-6xl lg:text-7xl font-paperlogy font-bold leading-tight">
                <span className="text-gradient">DESIGNER</span>
                <span className="text-primary">&</span>
              </h1>
              <h1 className="text-6xl lg:text-7xl font-paperlogy font-bold leading-tight text-foreground">
                ILLUSTRATOR<span className="text-primary">?</span>
              </h1>
            </div>
            
            <div className="relative">
              {/* Handwritten style signature */}
              <div className="text-4xl text-primary font-bold signature-text" data-testid="signature">
                Jane Doe
              </div>
            </div>
          </div>

          {/* Right Content - Portrait */}
          <div className="relative flex justify-center lg:justify-end">
            <div ref={imageRef} className="relative animate-float" data-testid="hero-image">
              {/* Modern stylized portrait */}
              <img 
                src="https://images.unsplash.com/photo-1494790108755-2616b612b77c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                alt="Stylized portrait of creative designer" 
                className="w-80 h-96 object-cover rounded-3xl shadow-2xl"
                data-testid="img-portrait"
              />
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-secondary rounded-full opacity-70"></div>
            </div>
            
            {/* Call-to-action buttons in floating position */}
            <div className="absolute bottom-10 right-10 space-y-2" data-testid="floating-buttons">
              <div className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg" data-testid="button-related">
                ⚡ RELATED
              </div>
              <div className="bg-white border border-primary text-primary px-4 py-2 rounded-full text-sm font-medium shadow-lg" data-testid="button-buy">
                🛒 BUY NOW
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
