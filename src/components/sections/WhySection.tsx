import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Target, Clock, TrendingUp, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    icon: Zap,
    title: 'Automation-first mindset',
    description: 'Every solution we build is designed to run without constant human intervention.',
  },
  {
    icon: Target,
    title: 'Business results > visuals',
    description: 'Pretty designs mean nothing if they don\'t drive revenue. We optimize for outcomes.',
  },
  {
    icon: Clock,
    title: 'Fast execution',
    description: 'We move at startup speed. Weeks, not quarters. Progress you can see immediately.',
  },
  {
    icon: TrendingUp,
    title: 'Systems that scale',
    description: 'Built for growth from day one. No rebuilding when you 10x your business.',
  },
  {
    icon: Users,
    title: 'Built for founders',
    description: 'We understand the startup grind. No enterprise bloat, no unnecessary complexity.',
  },
];

export const WhySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.why-title', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      itemsRef.current.forEach((item, index) => {
        gsap.from(item, {
          y: 40,
          opacity: 0,
          duration: 0.5,
          delay: index * 0.08,
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-background">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="why-title font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Why 10xBeam
          </h2>
          <div className="beam-line max-w-xs mx-auto" />
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              ref={(el) => {
                if (el) itemsRef.current[index] = el;
              }}
              className="group flex items-start gap-4 p-6 rounded-xl hover:bg-card/50 transition-colors duration-300"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <reason.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
