import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ArrowRight, Play } from 'lucide-react';

export const HeroSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 }
      )
        .fromTo(
          subtitleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.5'
        )
        .fromTo(
          ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.4'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Base */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/20" />
        
        {/* Beam Effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[100px] animate-float delay-300" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
                             linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Abstract 3D Beam */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
          <svg
            viewBox="0 0 1000 600"
            className="w-full h-full opacity-20"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="beamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(200 100% 50%)" stopOpacity="0" />
                <stop offset="50%" stopColor="hsl(200 100% 50%)" stopOpacity="1" />
                <stop offset="100%" stopColor="hsl(200 100% 50%)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,300 Q250,200 500,300 T1000,300"
              fill="none"
              stroke="url(#beamGradient)"
              strokeWidth="2"
              className="animate-beam"
            />
            <path
              d="M0,320 Q250,220 500,320 T1000,320"
              fill="none"
              stroke="url(#beamGradient)"
              strokeWidth="1"
              opacity="0.5"
              className="animate-beam delay-200"
            />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="container-narrow relative z-10 text-center">
        <h1
          ref={titleRef}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.1] mb-6"
        >
          We build{' '}
          <span className="text-gradient">AI-powered systems</span>
          <br />
          that multiply business growth.
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10"
        >
          Strategy, automation, and custom digital infrastructure for modern businesses.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton variant="primary" size="lg">
            Book a Call
            <ArrowRight className="ml-2 h-5 w-5" />
          </MagneticButton>
          <MagneticButton variant="ghost" size="lg">
            <Play className="mr-2 h-4 w-4" />
            See How It Works
          </MagneticButton>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-muted-foreground to-transparent" />
      </div>
    </section>
  );
};
