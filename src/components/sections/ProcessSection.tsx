import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Strategy & Audit',
    description: 'We analyze your business, identify bottlenecks, and map the highest-impact opportunities.',
  },
  {
    number: '02',
    title: 'Build & Automate',
    description: 'Our team designs and develops custom solutions engineered for your specific needs.',
  },
  {
    number: '03',
    title: 'Launch & Optimize',
    description: 'We deploy, test, and refine until performance metrics exceed expectations.',
  },
  {
    number: '04',
    title: 'Scale & Iterate',
    description: 'Continuous improvement and expansion as your business grows and evolves.',
  },
];

export const ProcessSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.from('.process-title', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      // Progress line animation
      gsap.from(lineRef.current, {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
      });

      // Steps stagger animation
      stepsRef.current.forEach((step, index) => {
        gsap.from(step, {
          x: index % 2 === 0 ? -60 : 60,
          opacity: 0,
          duration: 0.6,
          delay: index * 0.15,
          scrollTrigger: {
            trigger: step,
            start: 'top 85%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-secondary/30">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="process-title font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            How It Works
          </h2>
          <div className="beam-line max-w-xs mx-auto" />
        </div>

        {/* Process Steps */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div
            ref={lineRef}
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent md:-translate-x-1/2"
          />

          {/* Steps */}
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div
                key={step.number}
                ref={(el) => {
                  if (el) stepsRef.current[index] = el;
                }}
                className={`relative flex items-start gap-8 md:gap-16 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Step Number Circle */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10">
                  <div className="w-16 h-16 rounded-full bg-background border-2 border-primary flex items-center justify-center glow-primary">
                    <span className="font-display text-lg font-bold text-primary">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`ml-24 md:ml-0 md:w-[calc(50%-4rem)] ${
                    index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'
                  }`}
                >
                  <h3 className="font-display text-xl md:text-2xl font-semibold mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-[calc(50%-4rem)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
