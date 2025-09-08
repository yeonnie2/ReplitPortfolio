import { useEffect, useRef } from "react";

const skills = [
  {
    id: 1,
    title: "Gaming Skills",
    description: "Lorem ipsum dolor sit amet libero adipiscing elit dolor sit amet.",
    icon: "🎮",
    color: "primary"
  },
  {
    id: 2,
    title: "Creative Ideas",
    description: "Lorem ipsum dolor sit amet libero adipiscing elit dolor sit amet.",
    icon: "💡",
    color: "secondary"
  },
  {
    id: 3,
    title: "Design Direction",
    description: "Lorem ipsum dolor sit amet libero adipiscing elit dolor sit amet.",
    icon: "🎨",
    color: "accent"
  },
  {
    id: 4,
    title: "Responsiveness",
    description: "Lorem ipsum dolor sit amet libero adipiscing elit dolor sit amet.",
    icon: "📱",
    color: "primary"
  }
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap && sectionRef.current) {
      const gsap = window.gsap;
      
      gsap.from(".skill-item", {
        duration: 0.6,
        y: 20,
        opacity: 0,
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%"
        },
        ease: "back.out(1.7)"
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-white" data-testid="skills-section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-testid="skills-header">
          <h2 className="text-4xl font-paperlogy font-bold mb-4">Skills & Services</h2>
          <p className="text-muted-foreground">What I bring to the table</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <div 
              key={skill.id}
              className="skill-item text-center space-y-4"
              data-testid={`skill-${skill.id}`}
            >
              <div className={`w-16 h-16 bg-${skill.color} rounded-full flex items-center justify-center mx-auto`}>
                <span className="text-2xl" data-testid={`icon-skill-${skill.id}`}>
                  {skill.icon}
                </span>
              </div>
              <h4 className="font-paperlogy font-bold text-xl" data-testid={`text-skill-title-${skill.id}`}>
                {skill.title}
              </h4>
              <p className="text-muted-foreground text-sm" data-testid={`text-skill-description-${skill.id}`}>
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
