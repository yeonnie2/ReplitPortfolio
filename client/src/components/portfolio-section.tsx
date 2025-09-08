import { useEffect, useRef } from "react";

const portfolioItems = [
  {
    id: 1,
    title: "My Name Is Mud",
    category: "Colors",
    image: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/portfolio-image-46.jpg"
  },
  {
    id: 2,
    title: "Double Bodied Boy",
    category: "Colors",
    image: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/portfolio-image-47.jpg"
  },
  {
    id: 3,
    title: "The Artist's Journal",
    category: "Colors",
    image: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/portfolio-image-48.jpg"
  },
  {
    id: 4,
    title: "Handcrafted Paper",
    category: "Colors",
    image: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/portfolio-image-49.jpg"
  },
  {
    id: 5,
    title: "Minimal Animation",
    category: "Colors",
    image: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/portfolio-image-50.jpg"
  },
  {
    id: 6,
    title: "Poster Illustrations",
    category: "Colors",
    image: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/portfolio-image-51.jpg"
  },
  {
    id: 7,
    title: "Burst Into Laughter",
    category: "Colors",
    image: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/portfolio-image-52.jpg"
  },
  {
    id: 8,
    title: "Pleasant Balance",
    category: "Colors",
    image: "https://oberon.qodeinteractive.com/wp-content/uploads/2017/01/portfolio-image-53.jpg"
  }
];

export default function PortfolioSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap && sectionRef.current) {
      const gsap = window.gsap;
      
      gsap.from(".portfolio-item", {
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%"
        },
        ease: "power2.out"
      });

      // Portfolio hover effects
      const items = document.querySelectorAll('.portfolio-item');
      items.forEach((item: Element) => {
        item.addEventListener('mouseenter', function(this: HTMLElement) {
          gsap.to(this, {
            duration: 0.3,
            y: -10,
            boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
            ease: "power2.out"
          });
        });

        item.addEventListener('mouseleave', function(this: HTMLElement) {
          gsap.to(this, {
            duration: 0.3,
            y: 0,
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            ease: "power2.out"
          });
        });
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-muted" data-testid="portfolio-section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-testid="portfolio-header">
          <h2 className="text-4xl font-paperlogy font-bold mb-4">Portfolio Showcase</h2>
          <p className="text-muted-foreground">A collection of my creative work</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {portfolioItems.map((item) => (
            <div 
              key={item.id}
              className="portfolio-item bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer"
              data-testid={`portfolio-item-${item.id}`}
            >
              <img 
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
                data-testid={`img-portfolio-${item.id}`}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://picsum.photos/400/300?random=${item.id}`;
                }}
              />
              <div className="p-6">
                <h4 className="font-paperlogy font-bold text-lg mb-2" data-testid={`text-title-${item.id}`}>
                  {item.title}
                </h4>
                <p className="text-sm text-muted-foreground" data-testid={`text-category-${item.id}`}>
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
