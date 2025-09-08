import { useEffect, useRef } from "react";

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap && sectionRef.current) {
      const gsap = window.gsap;
      
      gsap.from(".experience-timeline", {
        duration: 0.8,
        x: -30,
        opacity: 0,
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%"
        },
        ease: "power2.out"
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-white" data-testid="experience-section">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Rad Work Experience */}
          <div className="space-y-12">
            <div className="text-center" data-testid="work-experience-header">
              <h2 className="text-5xl font-paperlogy font-bold text-gradient mb-2">Rad</h2>
              <h3 className="text-3xl font-paperlogy font-bold">Work</h3>
              <h4 className="text-2xl font-paperlogy">Experience</h4>
            </div>
            
            <div className="space-y-8">
              <div className="experience-timeline border-l-4 border-primary pl-8 relative" data-testid="timeline-freelance">
                <div className="absolute -left-3 top-0 w-6 h-6 bg-primary rounded-full"></div>
                <h4 className="text-xl font-paperlogy font-bold text-primary">Freelance / 2008-2010</h4>
                <p className="text-muted-foreground mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam blandit hendrerit faucibus. Suspendisse hendrerit turpis dui, morbi blandit luctus lorem.
                </p>
              </div>
              
              <div className="experience-timeline border-l-4 border-secondary pl-8 relative" data-testid="timeline-webdesigner">
                <div className="absolute -left-3 top-0 w-6 h-6 bg-secondary rounded-full"></div>
                <h4 className="text-xl font-paperlogy font-bold text-secondary">Web Designer / 2011-2016</h4>
                <p className="text-muted-foreground mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam blandit hendrerit faucibus. Suspendisse hendrerit turpis dui, morbi blandit luctus lorem.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Other Important Stuff */}
          <div className="space-y-12">
            <div className="text-center" data-testid="important-stuff-header">
              <h2 className="text-5xl font-paperlogy font-bold text-gradient mb-2">Other</h2>
              <h3 className="text-3xl font-paperlogy font-bold">Important</h3>
              <h4 className="text-2xl font-paperlogy">Stuff</h4>
            </div>
            
            <div className="space-y-8">
              <div className="experience-timeline border-l-4 border-accent pl-8 relative" data-testid="timeline-exhibition">
                <div className="absolute -left-3 top-0 w-6 h-6 bg-accent rounded-full"></div>
                <h4 className="text-xl font-paperlogy font-bold text-accent">Design Exhibition / 2014</h4>
                <p className="text-muted-foreground mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam blandit hendrerit faucibus. Suspendisse hendrerit turpis dui, morbi blandit luctus lorem.
                </p>
              </div>
              
              <div className="experience-timeline border-l-4 border-primary pl-8 relative" data-testid="timeline-awards">
                <div className="absolute -left-3 top-0 w-6 h-6 bg-primary rounded-full"></div>
                <h4 className="text-xl font-paperlogy font-bold text-primary">Design Awards / 2016</h4>
                <p className="text-muted-foreground mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam blandit hendrerit faucibus. Suspendisse hendrerit turpis dui, morbi blandit luctus lorem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
