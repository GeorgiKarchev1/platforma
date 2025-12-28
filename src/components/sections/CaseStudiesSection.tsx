import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'E-commerce Automation',
    category: 'AI & Automation',
    result: '340% increase in order processing speed',
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    title: 'SaaS Dashboard',
    category: 'Custom Development',
    result: 'Reduced manual reporting by 95%',
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    title: 'Lead Generation System',
    category: 'High-Conversion Website',
    result: '2.8x improvement in conversion rate',
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
];

export const CaseStudiesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.case-title', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      cardsRef.current.forEach((card, index) => {
        gsap.from(card, {
          y: 80,
          opacity: 0,
          duration: 0.7,
          delay: index * 0.15,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-secondary/20">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="case-title font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Recent Work
          </h2>
          <div className="beam-line max-w-xs mx-auto" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
              <div className="absolute inset-0 bg-card/80" />

              {/* Content */}
              <div className="relative p-8 h-full min-h-[280px] flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase tracking-widest text-primary font-medium">
                    {project.category}
                  </span>
                  <h3 className="font-display text-2xl font-semibold mt-3 mb-4 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>

                <div className="flex items-end justify-between">
                  <p className="text-sm text-muted-foreground max-w-[200px]">
                    {project.result}
                  </p>
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                </div>
              </div>

              {/* Hover Border */}
              <div className="absolute inset-0 border border-transparent group-hover:border-primary/30 rounded-2xl transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
